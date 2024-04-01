'use client'
import { Avatar } from '@/components/atoms/avatar';
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text';
import TextInput from '@/components/atoms/textinput/TextInput';
import { AvatarCell } from '@/components/molecules/avatarCell/AvatarCell';
import { UserListSummary } from "@/types"
import { User } from '@prisma/client';
import Fuse from 'fuse.js';
import * as React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import { FilterComponent } from '../filterComponent/FilterComponent';

export interface UserTableProps {
  users: UserListSummary[]
  onRowClicked: (row: UserListSummary) => void
  onCreate: () => void
}

let rolesToExclude: Array<string> = ["SYSTEM"]

export function UserTable(props: UserTableProps) {
  const [filterText, setFilterText] = React.useState('');
  const columns: TableColumn<UserListSummary>[] = React.useMemo(() => {
    const cols: TableColumn<UserListSummary>[] = [
      {
        name: 'Account',
        selector: (row: UserListSummary) => `ORD${row.id}`,
        cell: AvatarCell,
      },
      {
        name: 'First Name',
        selector: (row: UserListSummary) => `${row.firstName ?? 'Unknown'}`
      },
      {
        name: 'Last Name',
        selector: (row: UserListSummary) => `${row.lastName ?? 'Unknown'}`
      },
      {
        name: 'Role',
        selector: (row: UserListSummary) => `${row.role ?? 'Unknown'}`
      },
      {
        name: 'Type',
        selector: (row: UserListSummary) => `${row.type ?? 'Unknown'}`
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
      ]
    };

    const fuse = new Fuse(props.users, fuseOptions);

    // Change the pattern

    return fuse.search(filterText).map((i) => i.item)

  }, [props.users, filterText]);


  return (
    <div>
      <div>
        <div>
          <div className='flex gap-2 my-8'>
            <div className='flex gap-4 w-full justify-between items-center'>
              <Text text={`User Accounts`} variant='h5' />
              <Button onClick={props.onCreate} type='tertiary' text='Create User' />
            </div>
          </div>
        </div>
        <FilterComponent onFilter={(text: string) => setFilterText(text)} onClear={() => setFilterText('')} filterText={filterText} />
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
