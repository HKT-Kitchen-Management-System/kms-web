'use client'
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text';
import { AvatarCell } from '@/components/molecules/avatarCell/AvatarCell';
import { Prisma, Menu } from '@prisma/client';
import Fuse from 'fuse.js';
import * as React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import { FilterComponent } from '../filterComponent/FilterComponent';
import { nanoid } from 'nanoid';
import { uniqBy } from '@/utils/array';
import { OrderWithMenuOptionsAndShifts } from "@/types";
import { CreateNewListItem } from '@/components/molecules/createNewListItem';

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
  const columns: TableColumn<Prisma.MenuGetPayload<{}>>[] = React.useMemo(() => {
    const cols: TableColumn<Prisma.MenuGetPayload<{}>>[] = [
      {
        name: 'Menu',
        selector: (row: Prisma.MenuGetPayload<{}>) => `ORD${row.id}${nanoid()}`,
      },
      {
        name: 'Name',
        selector: (row: Menu, rowIndex) => `${row.name ?? nanoid()}`
      },
      {
        name: '',
        selector: (row: Menu) => `${row.lastModified ?? nanoid()}`
      },
      {
        name: 'Last Modified',
        selector: (row: Menu) => `${row.lastModified ?? nanoid()}`
      },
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
        "firstName",
        "lastName",
        "specialty",
        "email"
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
              {props.onCreate && <Button onClick={props.onCreate} type='tertiary' text='Create Menu' />}
            </div>
          </div>
        </div>
        {!props.disableSearch && <FilterComponent onFilter={(text: string) => setFilterText(text)} onClear={() => setFilterText('')} filterText={filterText} />}
      </div>
      <CreateNewListItem onClick={props.handleCreateNewClick} />
      <div>
        <DataTable
          highlightOnHover
          onRowClicked={props.onRowClicked}
          columns={columns}
          data={searchedItems}
          pagination
        />
      </div>
      <div>
        <DataTable
          highlightOnHover
          onRowClicked={props.onRowClicked}
          columns={columns}
          data={searchedItems}
          pagination
        />
      </div>
    </div>
  )
}
