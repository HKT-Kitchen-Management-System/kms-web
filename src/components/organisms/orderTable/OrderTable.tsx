'use client'
import { Chip } from '@/components/atoms/chip';
import { Icon } from '@/components/atoms/icon';
import { OrderWithMenuOptionsAndShifts } from '@/types';
import * as React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import Fuse from 'fuse.js';
import TextInput from '@/components/atoms/textinput/TextInput';
import { Text } from '@/components/atoms/text';
import { ChipGroup } from '@/components/molecules/chipGroup';

export interface OrderTableProps {
  orders: OrderWithMenuOptionsAndShifts[]
  onRowClicked: (row: OrderWithMenuOptionsAndShifts) => void
  type: 'Past' | 'Active' | 'New'
}

const statusFilterMap = {
  Past: ['COMPLETED', 'TERMINATED'],
  Active: ['READY', 'WAITING', 'IN_PROGRESS'],
  New: ['NEW']
}
export function OrderTable(props: OrderTableProps) {
  const [statusFilters, setStatusFilters] = React.useState<string[]>(statusFilterMap[props.type]);
  const [filterText, setFilterText] = React.useState('');
  const columns: TableColumn<OrderWithMenuOptionsAndShifts>[] = React.useMemo(() => {
    const cols: TableColumn<OrderWithMenuOptionsAndShifts>[] = [
      // {
      //   name: '',
      //   selector: (row: OrderWithMenuOptionsAndShifts) => row.id,
      //   cell: IconCell,
      // },
      {
        name: 'Number',
        selector: (row: OrderWithMenuOptionsAndShifts) => `ORD${row.id}`,
      },
      {
        name: 'Status',
        selector: (row: OrderWithMenuOptionsAndShifts) => row.id,
        cell: ChipCell,
      },
      {
        name: 'Name',
        selector: (row: OrderWithMenuOptionsAndShifts) => row.customer.name,
      },
    ];

    if (props.type === 'Past' || props.type === 'New') {
      cols.push({
        name: 'Created',
        selector: (row: OrderWithMenuOptionsAndShifts) => `${row.customer.lastModified?.toLocaleTimeString('en-AU', { hour12: false, hour: 'numeric', minute: 'numeric' } as any)} ${row.event?.start.toLocaleDateString('en-AU')}`,
      })
      cols.push({
        name: 'Delivery Date',
        selector: (row: OrderWithMenuOptionsAndShifts) => `${row.event?.start.toLocaleTimeString('en-AU', { hour12: false, hour: 'numeric', minute: 'numeric' } as any)} ${row.event?.start.toLocaleDateString('en-AU')}`,
      })
    } else if (props.type === 'Active') {
      cols.push({
        name: 'Delivery Date',
        selector: (row: OrderWithMenuOptionsAndShifts) => `${row.event?.start.toLocaleTimeString('en-AU', { hour12: false, hour: 'numeric', minute: 'numeric' } as any)} ${row.event?.start.toLocaleDateString('en-AU')}`,
      })
      cols.push({
        name: 'Meal Artist Availability',
        selector: (row: OrderWithMenuOptionsAndShifts) => row.id,
        cell: MealArtistAvailabilityCell,
      })
    }
    return cols
  }, [])

  const searchedItems = React.useMemo(() => {
    if (!filterText) {
      return props.orders;
    }
    if (filterText === '') {
      return props.orders;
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
        "id",
        "customer.email",
        "customer.name",
        "status",
      ]
    };

    const fuse = new Fuse(props.orders, fuseOptions);

    // Change the pattern

    return fuse.search(filterText).map((i) => i.item)

  }, [props.orders, filterText]);

  const filteredItems = React.useMemo(() => {
    return searchedItems.filter(order => {
      if (statusFilters.length === 0) {
        return true;
      }
      if (statusFilters.includes(order.status)) {
        return true;
      }
      return false;
    })
  }, [searchedItems, statusFilters]);

  React.useEffect(() => {
    console.log('filteredItems', filterText)
  }, [filterText]);

  return (
    <div>
      <div>
        <div>
          <Text fontWeight={700} text={`${props.type} Orders`} variant='h5' />
          <div className='flex gap-2 my-8'>
            {
              props.type === 'New' && (
                <div className='flex gap-4 justify-center items-center'>
                  <Icon icon='LocalDiningIcon' color='black' size='large' />
                  <Text text={`${filteredItems.length} new order proposals`} variant='h5' />
                </div>
              )
            }
            {
              props.type !== 'New' && statusFilters.map((status) => {
                console.log('status', status)
                return (
                  <Chip
                    onRightIconClick={() => setStatusFilters(prev => prev.filter(i => i !== status))}
                    rightIcon='Close'
                    label={`${status}`}
                    type={status == 'NEW' ? 'blue' : status == 'WAITING' ? 'gray' : status == 'COMPLETED' ? 'purple' : status == 'TERMINATED' ? 'red' : status == 'IN_PROGRESS' ? 'orange' : 'green'}
                    size='large'
                  />
                )

              })
            }
          </div>
        </div>
        <FilterComponent onFilter={(text: string) => setFilterText(text)} onClear={() => setFilterText('')} filterText={filterText} />
      </div>
      <div>
        <DataTable
          highlightOnHover
          onRowClicked={props.onRowClicked}
          columns={columns}
          data={filteredItems}
          pagination
        />
      </div>
    </div>
  )
}

function getAvailableCounts(row: OrderWithMenuOptionsAndShifts): { available: number, unavailable: number, noResponse: number } {
  let available = 0;
  let unavailable = 0;
  let noResponse = 0;
  for (const shift of row.shifts) {
    if (shift.request.status === 'APPROVED') {
      available++;
    }
    if (shift.request.status === 'REJECTED') {
      unavailable++;
    }
    if (shift.request.status === 'PENDING') {
      noResponse++;
    }
  }
  return { available, unavailable, noResponse };
}

function MealArtistAvailabilityCell(row: OrderWithMenuOptionsAndShifts, rowIndex: number, column: any, id: any) {
  return (
    <div key={id} className='pt-2'>
      <ChipGroup rows={[
        [
          { label: `${getAvailableCounts(row).available} No Response`, type: 'gray', size: 'small' },
          { label: `${getAvailableCounts(row).available} Unavailable`, type: 'red', size: 'small' }
        ],
        [
          { label: `${getAvailableCounts(row).available} Available`, type: 'green', size: 'small' }
        ],
      ]} />
    </div>
  )
}

function IconCell(row: any, rowIndex: number, column: any, id: any) {
  return (
    <div key={id}>
      <Icon icon='InfoIcon' color='black' />
    </div>
  )
}

function ChipCell(row: OrderWithMenuOptionsAndShifts, rowIndex: number, column: any, id: any) {
  return (
    <div key={`${id}-${rowIndex}-chip`}>
      <Chip label={row.status} type={row.status == 'NEW' ? 'blue' : row.status == 'WAITING' ? 'gray' : row.status == 'COMPLETED' ? 'purple' : row.status == 'TERMINATED' ? 'red' : row.status == 'IN_PROGRESS' ? 'orange' : 'green'} size='large' />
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
