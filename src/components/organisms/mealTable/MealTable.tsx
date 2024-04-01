'use client'
import { Avatar } from '@/components/atoms/avatar';
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text';
import TextInput from '@/components/atoms/textinput/TextInput';
import { Meal, Prisma } from '@prisma/client';
import Fuse from 'fuse.js';
import * as React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';

export interface MealTableProps {
  meals: Prisma.MealGetPayload<{ include: { mealArtists: true } }>[]
  onRowClicked: (row: Prisma.MealGetPayload<{ include: { mealArtists: true } }>) => void
  onCreate?: () => void
  title?: string
  disableSearch?: boolean
}

export function MealTable(props: MealTableProps) {
  const [filterText, setFilterText] = React.useState('');
  const columns: TableColumn<Prisma.MealGetPayload<{ include: { mealArtists: true } }>>[] = React.useMemo(() => {
    const cols: TableColumn<Prisma.MealGetPayload<{ include: { mealArtists: true } }>>[] = [
      {
        name: 'Meal',
        selector: (row: Meal) => `ORD${row.id}`,
        cell: ImageCell
      },
      {
        name: 'Name',
        selector: (row: Meal) => `${row.name ?? 'Unknown'}`
      },
      {
        name: 'Origin',
        selector: (row: Meal) => `${row.origin ?? 'Unknown'}`
      },
    ];

    return cols
  }, []);

  const searchedItems = React.useMemo(() => {
    if (!filterText) {
      return props.meals;
    }
    if (filterText === '') {
      return props.meals;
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
        "origin",
      ]
    };

    const fuse = new Fuse(props.meals, fuseOptions);

    return fuse.search(filterText).map((i) => i.item)

  }, [props.meals, filterText]);


  return (
    <div>
      <div>
        <div>
          <div className='flex gap-2 my-8'>
            <div className='flex gap-4 w-full justify-between items-center'>
              <Text text={props.title ?? `Meal Management`} variant='h5' />
              {props.onCreate && <Button onClick={props.onCreate} type='tertiary' text='Create Meal' />}
            </div>
          </div>
        </div>
        {!props.disableSearch && (<FilterComponent onFilter={(text: string) => setFilterText(text)} onClear={() => setFilterText('')} filterText={filterText} />)}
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

function ImageCell(row: Meal, rowIndex: number, column: any, id: any) {
  return (
    <div key={id} className='p-2'>
      <Avatar size='huge' src={`${row.picture}`} />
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
