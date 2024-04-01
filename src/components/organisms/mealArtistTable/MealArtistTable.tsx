'use client'
import { Avatar } from '@/components/atoms/avatar';
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text';
import TextInput from '@/components/atoms/textinput/TextInput';
import { Prisma, User } from '@prisma/client';
import Fuse from 'fuse.js';
import * as React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';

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
        selector: (row: User) => `${row.firstName ?? 'Unknown'}`
      },
      {
        name: 'Specialty',
        selector: (row: User) => `${row.specialty ?? 'Unknown'}`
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
          onRowClicked={props.onRowClicked}
          columns={columns}
          data={searchedItems}
          pagination
        />
      </div>
    </div>
  )
}



function AvatarCell(row: User, rowIndex: number, column: any, id: any) {
  return (
    <div key={id} className='p-2'>
      <Avatar rounded size='normal' src={row.picture} />
    </div>
  )
}

const FilterComponent = ({ filterText, onFilter, onClear }: any) => (
  <>
    <TextInput
      onIconRightClick={onClear}
      iconRight='Close'
      fullWidth
      iconLeft='SearchIcon'
      type='text'
      variant='standard'
      placeholder='Search by Number, Status, or Customer'
      value={filterText}
      setValue={onFilter}
      isValid={true}
    />
  </>
);
