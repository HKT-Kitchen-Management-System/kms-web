'use client'
import { Chip } from '@/components/atoms/chip';
import { Icon } from '@/components/atoms/icon';
import { Text } from '@/components/atoms/text';
import { OrderWithMenuOptionsAndShifts } from '@/types';
import Fuse from 'fuse.js';
import * as React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import { FilterComponent } from '../filterComponent/FilterComponent';
import { OrderStatusCell } from "@/components/molecules/orderStatusCell"
import { getAvailableCounts } from '@/utils/order';
import { OrderSubStatusCell } from '@/components/molecules/orderSubStatusCell';

export interface OrderTableProps {
  orders: OrderWithMenuOptionsAndShifts[]
  onRowClicked: (row: OrderWithMenuOptionsAndShifts) => void
  type: 'Past' | 'Active' | 'New' | 'All'
}

const statusFilterMap = {
  Past: ['COMPLETED', 'TERMINATED'],
  Active: ['READY', 'WAITING', 'IN_PROGRESS'],
  New: ['NEW'],
  All: ['READY', 'WAITING', 'IN_PROGRESS', 'COMPLETED', 'TERMINATED', 'NEW']
}
export function OrderTable(props: OrderTableProps) {
  const [statusFilters, setStatusFilters] = React.useState<string[]>(statusFilterMap[props.type]);
  const [filterText, setFilterText] = React.useState('');
  const columns: TableColumn<OrderWithMenuOptionsAndShifts>[] = React.useMemo(() => {
    const cols: TableColumn<OrderWithMenuOptionsAndShifts>[] = [
      {
        name: 'Number',
        selector: (row: OrderWithMenuOptionsAndShifts) => `ORD${row.id}`,
      },
      {
        name: 'Status',
        selector: (row: OrderWithMenuOptionsAndShifts) => row.id,
        cell: (row: OrderWithMenuOptionsAndShifts, rowIndex: number, column: any, id: string | number) => <OrderStatusCell row={row} rowIndex={rowIndex} column={column} id={row.id} />,
      },
      {
        name: 'SubStatus',
        selector: (row: OrderWithMenuOptionsAndShifts) => row.id,
        cell: (row: OrderWithMenuOptionsAndShifts, rowIndex: number, column: any, id: string | number) => <OrderSubStatusCell row={row} rowIndex={rowIndex} column={column} id={row.id} />,
      },
      {
        name: 'Name',
        selector: (row: OrderWithMenuOptionsAndShifts) => row.customer.name,
      },
    ];

    if (props.type === 'Past' || props.type === 'New') {
      cols.push({
        name: 'Created',
        selector: (row: OrderWithMenuOptionsAndShifts) => `${row.customer.lastModified?.toLocaleTimeString('en-AU', { hour12: false, hour: 'numeric', minute: 'numeric' } as any)} ${row.customer?.lastModified.toLocaleDateString('en-AU')}`,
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
        name: 'No Response',
        selector: (row: OrderWithMenuOptionsAndShifts) => `${getAvailableCounts(row).noResponse}`,
      })
      cols.push({
        name: 'Available',
        selector: (row: OrderWithMenuOptionsAndShifts) => `${getAvailableCounts(row).available}`,
      })
      cols.push({
        name: 'Unavailable',
        selector: (row: OrderWithMenuOptionsAndShifts) => `${getAvailableCounts(row).unavailable}`,
      })
    }
    return cols
  }, [props.type]);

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
              props.type !== 'New' && statusFilters.map((status, index) => {
                return (
                  <Chip
                    key={`${status}-${index}`}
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
        <FilterComponent placeholder='Search by id, email, name or status' onFilter={(text: string) => setFilterText(text)} onClear={() => setFilterText('')} filterText={filterText} />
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

