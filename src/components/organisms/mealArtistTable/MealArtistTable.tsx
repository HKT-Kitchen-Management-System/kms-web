'use client'
import { Avatar } from '@/components/atoms/avatar';
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text';
import TextInput from '@/components/atoms/textinput/TextInput';
import { AvatarCell } from '@/components/molecules/avatarCell/AvatarCell';
import { Prisma, User } from '@prisma/client';
import Fuse from 'fuse.js';
import * as React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import { FilterComponent } from '../filterComponent/FilterComponent';
import { nanoid } from 'nanoid';

export interface MealArtistTableProps {
  users: Prisma.UserGetPayload<{ include: { meals: true } }>[]
  onRowClicked: (row: Prisma.UserGetPayload<{ include: { meals: true } }>) => void
  onCreate?: () => void
  disableSearch?: boolean
  title?: string
}

export function MealArtistTable(props: MealArtistTableProps) {
  const [filterText, setFilterText] = React.useState('');
  const columns: TableColumn<Prisma.UserGetPayload<{ include: { meals: true } }>>[] = React.useMemo(() => {
    const cols: TableColumn<Prisma.UserGetPayload<{ include: { meals: true } }>>[] = [
      {
        name: 'Profile',
        selector: (row: Prisma.UserGetPayload<{ include: { meals: true } }>) => `ORD${row.id}`,
        cell: AvatarCell
      },
      {
        name: 'Name',
        selector: (row: User) => `${row.firstName ?? nanoid()} ${row.lastName}`
      },
      {
        name: 'Specialty',
        selector: (row: User) => `${row.specialty ?? nanoid()}`
      },
    ];

    return cols
  }, []);

  const searchedItems = React.useMemo(() => {
    if (!filterText) {
      return props.users;
    }
    if (filterText === '') {
      return props.users;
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

    const fuse = new Fuse(props.users, fuseOptions);

    // Change the pattern

    return fuse.search(filterText).map((i) => i.item)

  }, [props.users, filterText]);

  const filteredItems = React.useMemo(() => {
    // return searchedItems with out duplicates
    const uniqueItems: any = []
    for (const item of searchedItems) {
      if (!uniqueItems.find((i: any) => i.id === item.id)) {
        uniqueItems.push(item);
      }
      return uniqueItems;
    }
  }, [searchedItems]);


  return (
    <div>
      <div>
        <div>
          <div className='flex gap-2 my-8'>
            <div className='flex gap-4 w-full justify-between items-center'>
              <Text text={props.title ?? `Meal Artist Profiles`} variant='h5' />
              {props.onCreate && <Button onClick={props.onCreate} type='tertiary' text='Create Meal Artist' />}
            </div>
          </div>
        </div>
        {!props.disableSearch && <FilterComponent onFilter={(text: string) => setFilterText(text)} onClear={() => setFilterText('')} filterText={filterText} />}
      </div>
      <div>
        <DataTable
          highlightOnHover
          key={nanoid()}
          onRowClicked={props.onRowClicked}
          columns={columns}
          data={filteredItems}
          pagination
        />
      </div>
    </div>
  )
}
