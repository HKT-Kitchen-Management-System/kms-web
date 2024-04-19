'use client'
import { Text } from '@/components/atoms/text';
import { DropdownCellWithCb } from '@/components/molecules/dropdownCell';
import { Prisma } from '@prisma/client';
import Fuse from 'fuse.js';
import * as React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import { FilterComponent } from '../filterComponent/FilterComponent';
import { DateUtils } from '@/utils';
import { CustomDropdownCellWithCb } from '@/components/molecules/customDropdownCell';
import { colors } from '@/theme';
import { uniqBy } from '@/utils/array';
import { OrderWithMenuOptionsAndShifts } from '@/types';
import { useRouter } from 'next/navigation';

type Shift = Prisma.ShiftGetPayload<{ include: { mealArtist: true, request: true, event: true } }>
export interface MealArtistAvailabilityTableProps {
  shifts: Shift[]
  orders?: OrderWithMenuOptionsAndShifts[]
  onRowClicked: (row: Shift) => void
  onCreate?: () => void
  disableSearch?: boolean
  title?: string
  orderId?: string
  handleAvailabilityChange: (row: Shift, status: Shift['request']['status']) => void
  viewer: "mealArtist" | "admin"
}

const statusMap: { [key: string]: string } = {
  'APPROVED': '3',
  'REJECTED': '2',
  'PENDING': '1',
}
const statusMapWithdraw: { [key: string]: string } = {
  'WITHDRAWN': '4',
  'APPROVED': '3',
  'REJECTED': '2',
  'PENDING': '1',
}
const statusMapReverse: { [key: string]: Shift['request']['status'] } = {
  '3': 'APPROVED',
  '2': 'REJECTED',
  '1': 'PENDING'
}
const statusMapReverseWithdraw: { [key: string]: Shift['request']['status'] } = {
  '4': 'WITHDRAWN',
  '3': 'APPROVED',
  '2': 'REJECTED',
  '1': 'PENDING'
}

const smr = {
  mealArtist: statusMapReverse,
  admin: statusMapReverseWithdraw
}
const m = {
  mealArtist: statusMap,
  admin: statusMapWithdraw
}



const options = {
  mealArtist: [{ label: 'No Response', value: '1', bg: colors.gray }, { label: 'Not Available', value: '2', bg: colors.red }, { label: 'Available', value: '3', bg: colors.success }],
  admin: [{ label: 'No Response', value: '1', bg: colors.gray }, { label: 'Not Available', value: '2', bg: colors.red }, { label: 'Available', value: '3', bg: colors.success }, { label: 'Withdrawn', value: '4', bg: colors.red }]
}

function getNumberOfPeople(orders: OrderWithMenuOptionsAndShifts[], shift: Shift) {
  const order = orders.find(o => o.id === shift.orderId)
  return order?.numberOfPeople ?? "Not Specified"
}

export function MealArtistAvailabilityTable(props: MealArtistAvailabilityTableProps) {
  const DropdownCell = CustomDropdownCellWithCb<Prisma.RequestGetPayload<{}>['status']>(props.handleAvailabilityChange, smr[props.viewer], m[props.viewer], options[props.viewer])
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
    ];

    if (props.viewer === 'mealArtist') {
      cols.push(
        {
          name: 'Number Of People',
          selector: (row: Shift) => `${getNumberOfPeople(props.orders ?? [], row)}`,
        }
      )
      cols.push({
        name: 'Availability',
        selector: (row: Shift) => `${row.request.id}`,
        cell: DropdownCell
      })
    }
    if (props.viewer === 'admin') {
      cols.push({
        name: 'Availability',
        selector: (row: Shift) => `${row.request.id}`,
        cell: DropdownCell
      })
    }

    return cols
  }, [DropdownCell, props.viewer])
  console.log("pprops.shifts", props.shifts)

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
              <Text text={props.title ?? `Meal Artist Availabilities for ORD_${props.orderId}`} variant='h5' />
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
          data={uniqBy(searchedItems, (i) => i.mealArtistId)}
          pagination
        />
      </div>
    </div>
  )
}
