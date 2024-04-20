'use client'
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text';
import { Prisma, Menu } from '@prisma/client';
import Fuse from 'fuse.js';
import { useStyles } from "./styles";
import * as React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import { FilterComponent } from '../filterComponent/FilterComponent';
import { nanoid } from 'nanoid';
import { OrderWithMenuOptionsAndShifts } from "@/types";
import { Services } from "@/services"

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
  const [menus, setMenus] = React.useState<Menu[]>(props.menus)

  React.useEffect(() => {
    setSelectedOption(props.selectedMenuIds ? props.selectedMenus.filter((mo) => props.selectedMenuIds?.includes(mo.id)) : [])
  }, [props.selectedMenuIds, props.selectedMenus])

  function addMenuToOptions(menu: Prisma.MenuGetPayload<{}>) {
    (async () => {
      await Services.Order.addSelectedMenuOptionToOrder(menu.id, props.orderId)
      setSelectedOption((prev) => {
        if (prev.includes(menu)) return prev
        return [...prev, menu]
      })
    })()
  }

  function removeMenuFromOptions(menu: Prisma.MenuGetPayload<{}>) {
    (async () => {
      await Services.Order.removeMenuFromOrder(menu.id, props.orderId)
      setSelectedOption((prev) => {
        return prev.filter((mo) => mo.id !== menu.id)
      })
      setMenus((prev) => {
        return [...prev, menu]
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
        name: 'Price Per Person',
        selector: (row: Menu) => `$${row.price ?? nanoid()}`,
      },
      // {
      //   name: '',
      // selector: (row: Menu) => row.id,
      //
      // // cell: (row: Menu) =>
      // //   <div className="p-4">
      // //     <Button onClick={() => addMenuToOptions(row)} text='Add' />
      // //   </div>
      // },
      {
        name: '',
        selector: (row: Menu) => row.id,
        cell: (row: Menu) =>
            <div className="p-4">
              <Button type="tertiary" onClick={() => props.onRowClicked(row)} iconRight="OpenInNew" text='Edit' />
            </div>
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
        name: 'Price Per Person',
        selector: (row: Menu) => `$${row.price ?? nanoid()}`,
      },
      {
        name: '',
        selector: (row: Menu) => row.id,
        cell: (row: Menu) => (
            <div className="p-4">
              <Button type="tertiary" onClick={() => props.onRowClicked(row)} iconRight="OpenInNew" text='Edit' />
            </div>
        )
      },
      {
        name: '',
        selector: (row: Menu) => row.id,
        cell: (row: Menu) => <div className='p-2'><Button type="danger" onClick={() => removeMenuFromOptions(row)} text='Remove' /></div>
      },
    ];

    return cols
  }, []);

  const searchedItems = React.useMemo(() => {
    if (!filterText) {
      return menus;
    }
    if (filterText === '') {
      return menus;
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

    const fuse = new Fuse(menus, fuseOptions);

    // Change the pattern

    return fuse.search(filterText).map((i) => i.item)

  }, [menus, filterText]);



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
              onRowClicked={removeMenuFromOptions}
              columns={columnsSelected}
              data={selectedOption}
              pagination
              customStyles={$styles.selectedMenuTableHead}
          />
        </div>
        <div className='flex gap-2 my-8'>
          <div className='flex gap-4 w-full justify-between items-center'>
            <Text text="Menu Options" variant='h5' />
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
      {!props.disableSearch && <FilterComponent placeholder='Search by name' onFilter={(text: string) => setFilterText(text)} onClear={() => setFilterText('')} filterText={filterText} />}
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
