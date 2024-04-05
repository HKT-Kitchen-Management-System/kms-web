'use client'
import { Text } from '@/components/atoms/text';
import { DropdownCellWithCb } from '@/components/molecules/dropdownCell';
import { Prisma } from '@prisma/client';
import Fuse from 'fuse.js';
import * as React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import { FilterComponent } from '../filterComponent/FilterComponent';
import { DateUtils } from '@/utils';

type Shift = Prisma.ShiftGetPayload<{ include: { mealArtist: true, request: true, event: true } }>
export interface MealArtistAvailabilityTableProps {
  shifts: Shift[]
  onRowClicked: (row: Shift) => void
  onCreate?: () => void
  disableSearch?: boolean
  title?: string
  orderId?: string
  handleAvailabilityChange: (row: Shift, status: Shift['request']['status']) => void
  viewer: "mealArtist" | "admin"
}


export function MealArtistAvailabilityTable(props: MealArtistAvailabilityTableProps) {
  const DropdownCell = DropdownCellWithCb(props.handleAvailabilityChange)
  const [filterText, setFilterText] = React.useState('');
  const columns: TableColumn<Shift>[] = React.useMemo(() => {
    const cols: TableColumn<Shift>[] = [
      {
        name: props.viewer === 'mealArtist' ? 'Number' : 'Name',
        selector: (row: Shift) => props.viewer === 'mealArtist' ? `ORD_${row.orderId}` : `${row.mealArtist.firstName ?? 'Unknown'} ${row.mealArtist.lastName}`
      },
      {
        name: props.viewer === 'mealArtist' ? 'Cook Date' : 'Specialty',
        selector: (row: Shift) => props.viewer === 'mealArtist' ? `${DateUtils.getDateTimeString(row.event.start)}` : `${row.mealArtist.specialty ?? 'Unknown'}`
      },
      {
        name: 'Availability',
        selector: (row: Shift) => `${row.request.id}`,
        cell: DropdownCell
      },
    ];

    return cols
  }, [DropdownCell, props.viewer])

  const searchedItems = React.useMemo(() => {
    if (!filterText) {
      return props.shifts;
    }
    if (filterText === '') {
      return props.shifts;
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
        "mealArtist.firstName",
        "mealArtist.lastName",
      ]
    };

    const fuse = new Fuse(props.shifts, fuseOptions);

    // Change the pattern

    return fuse.search(filterText).map((i) => i.item)

  }, [props.shifts, filterText]);


  return (
    <div>
      <div>
        <div>
          <div className='flex gap-2 my-8'>
            <div className='flex gap-4 w-full justify-between items-center'>
              <Text text={props.title ?? `Meal Artist Availablities for ORD_${props.orderId}`} variant='h5' />
            </div>
          </div>
        </div>
        {!props.disableSearch && <FilterComponent placeholder={'Search by name'} onFilter={(text: string) => setFilterText(text)} onClear={() => setFilterText('')} filterText={filterText} />}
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
