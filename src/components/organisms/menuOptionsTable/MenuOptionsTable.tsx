'use client'
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text';
import { AvatarCell } from '@/components/molecules/avatarCell/AvatarCell';
import { Prisma, Menu } from '@prisma/client';
import Fuse from 'fuse.js';
import { useStyles } from "./styles";
import * as React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import { FilterComponent } from '../filterComponent/FilterComponent';
import { nanoid } from 'nanoid';
import { uniqBy } from '@/utils/array';
import { OrderWithMenuOptionsAndShifts } from "@/types";
import { CreateNewListItem } from '@/components/molecules/createNewListItem';
import { Services } from "@/services"
import { removeMenuFromOrder } from '@/services/OrderService';

export interface MenuOptionsTableProps {
  menus: Prisma.MenuGetPayload<{}>[]
  onRowClicked: (row: Prisma.MenuGetPayload<{}>) => void
  onCreate?: () => void
  disableSearch?: boolean
  title?: string
  editing: boolean,
  handleUpdateMealPositions: (mealId: number, between: (number | null)[]) => void,
  handleButtonClick: () => void
  possibleMenus: OrderWithMenuOptionsAndShifts['menuOptions']
  setSelectedMenus: (menus: OrderWithMenuOptionsAndShifts['menuOptions']) => void
  handleCreateNewClick: () => void
  selectedMenuIds: number[]
  selectedMenus: OrderWithMenuOptionsAndShifts['menuOptions']
  handleMenuClick: (menu: OrderWithMenuOptionsAndShifts['menuOptions']['0']) => void
  orderId: number
}

export function MenuOptionsTable(props: MenuOptionsTableProps) {
  const [filterText, setFilterText] = React.useState('');
  const [selectedOption, setSelectedOption] = React.useState<Menu[]>(props.selectedMenuIds ? props.selectedMenus.filter((ma) => props.selectedMenuIds?.includes(ma.id)) : [])

React.useEffect(() => {
  setSelectedOption(props.selectedMenuIds ? props.selectedMenus.filter((mo) => props.selectedMenuIds?.includes(mo.id)) : [])
}, [props.selectedMenuIds, props.selectedMenus])

  function addMenuToOptions(menu: Prisma.MenuGetPayload<{}>) {
    (async () => {
    await Services.Order.addProposedMenuOptionToOrder(menu, props.orderId)
    await setSelectedOption((prev) => {
      if (prev.includes(menu)) return prev
      return [...prev, menu]
    })
    })()
  }

  function removeMenuToOptions(menu: Prisma.MenuGetPayload<{}>) {
    (async () => {
    await Services.Order.removeProposedMenuFromOrder(menu, props.orderId)
    await setSelectedOption((prev) => {
      return prev.filter((mo) => mo.id !== menu.id)
    })
    })()

  }
  
  const $styles = useStyles()
  const columnsAvailable: TableColumn<Menu>[] = React.useMemo(() => {
    const cols: TableColumn<Menu>[] = [
      {
        name: 'Name',
        selector: (row: Menu, rowIndex) => `${row.name ?? nanoid()}`
      },
      {
        name: 'Last Modified',
        selector: (row: Menu) => `${row.lastModified.toLocaleString() ?? nanoid()}`
      },
      {
        name: 'Price PP',
        selector: (row: Menu) => `${row.price ?? nanoid()}`,
      },
      {
        name: '',
        selector: (row: Menu) => row.id,
        cell: (row: Menu) => <Button onClick={() => addMenuToOptions(row)} text='Add' />
      },
      {
        name: '',
        selector: (row: Menu) => row.id,
        cell: (row: Menu) => <Button type="tertiary" onClick={() => props.onRowClicked(row)} iconRight="OpenInNew" text='Edit' />
      }
    ];

    return cols
  }, []);
  const columnsSelected: TableColumn<Menu>[] = React.useMemo(() => {
    const cols: TableColumn<Menu>[] = [
      {
        name: 'Name',
        selector: (row: Menu, rowIndex) => `${row.name ?? nanoid()}`
      },
      {
        name: 'Last Modified',
        selector: (row: Menu) => `${row.lastModified.toLocaleString() ?? nanoid()}`
      },
      {
        name: '',
        selector: (row: Menu) => row.id,
        cell: (row: Menu) => <Button type="danger" onClick={() => removeMenuToOptions(row)} text='Remove' />
      },
      {
        name: '',
        selector: (row: Menu) => row.id,
        cell: (row: Menu) => <Button type="tertiary" onClick={() => props.onRowClicked(row)} iconRight="OpenInNew" text='Edit' />
      }
    ];

    return cols
  }, []);

  const searchedItems = React.useMemo(() => {
    if (!filterText) {
      return props.menus;
    }
    if (filterText === '') {
      return props.menus;
    }
    const fuseOptions = {
      isCaseSensitive: false,
      // includeScore: false,
      shouldSort: true,
      // includeMatches: false,
      // findAllMatches: false,
      // minMatchCharLength: 1,
      // location: 0,
      // threshold: 0.6,
      // distance: 100,
      // useExtendedSearch: false,
      // ignoreLocation: false,
      // ignoreFieldNorm: false,
      // fieldNormWeight: 1,
      keys: [
        "name",
      ]
    };

    const fuse = new Fuse(props.menus, fuseOptions);

    // Change the pattern

    return fuse.search(filterText).map((i) => i.item)

  }, [props.menus, filterText]);



  return (
    <div>
      <div>
        <div>
          <div className='flex gap-2 my-8'>
            <div className='flex gap-4 w-full justify-between items-center'>
              <Text text={props.title ?? `Meal Artist Profiles`} variant='h5' />
              {props.handleCreateNewClick && <Button onClick={props.handleCreateNewClick} type='tertiary' text='Create Menu' />}
            </div>
          </div>
        </div>
      </div>
      <div>
        <DataTable
          highlightOnHover
          onRowClicked={removeMenuToOptions}
          columns={columnsSelected}
          data={selectedOption}
          pagination
          customStyles={$styles.selectedMenuTableHead}
        />
      </div>
      <div className='flex gap-2 my-8'>
        <div className='flex gap-4 w-full justify-between items-center'>
          <Text text="Available Menus" variant='h5' />
        </div>
      </div>
      {!props.disableSearch && <FilterComponent onFilter={(text: string) => setFilterText(text)} onClear={() => setFilterText('')} filterText={filterText} />}
      <div>
        <DataTable
          highlightOnHover
          onRowClicked={addMenuToOptions}
          columns={columnsAvailable}
          data={searchedItems.filter((mo) => !selectedOption.includes(mo))}
          pagination
          customStyles={$styles.availableMenuTableHead}
        />
      </div>
    </div>
  )
}
