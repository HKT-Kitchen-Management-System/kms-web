'use client'
import { Text } from '@/components/atoms/text';
import { Prisma } from '@prisma/client';
import * as React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import { DateUtils } from '@/utils';
import { ButtonCellWithCb } from '@/components/molecules/buttonCell';
import { MenuOptionsPdf } from '@/components/atoms/menuOptionsPdf';
import { MenuWithItems } from '@/types';
import { Services } from '@/services';
import { Document, PDFViewer } from '@react-pdf/renderer';
import { PdfView } from '@/components/atoms/pdfView';
import { useRouter } from 'next/navigation';

export type Order = Prisma.OrderGetPayload<{ include: { shifts: true, event: { include: { location: true } } } }>
export interface MealArtistConfirmedOrdersTableProps {
  orders: Order[]
  onRowClicked: (row: Order) => void
  onCreate?: () => void
  disableSearch?: boolean
  title?: string
  orderId?: string
  onWithdraw?: (order: Order) => void
}

export function MealArtistConfirmedOrdersTable(props: MealArtistConfirmedOrdersTableProps) {
  const router = useRouter()

  const MenuButton = React.useMemo(() => {
    return ButtonCellWithCb({ type: 'tertiary', text: 'Menu', iconRight: 'OpenInNew', onClick: () => { } }, (row: Order) => {
      router.push(`/my-orders/${row.id}`)
    })
  }, [])

  const WithdrawButton = React.useMemo(() => {
    return ButtonCellWithCb({ type: 'danger', text: 'Withdraw', iconRight: 'OpenInNew', onClick: () => { props.onWithdraw } }, (row: Order) => { })
  }, [])

  const columns: TableColumn<Order>[] = React.useMemo(() => {
    const cols: TableColumn<Order>[] = [
      {
        name: 'Number',
        selector: (row: Order) => `ORD_${row.id ?? 'Unknown'}`
      },
      {
        name: 'Cook Date',
        selector: (row: Order) => `${DateUtils.getDateTimeString(row.event?.start) ?? 'Unknown'}`,
      },
      {
        name: 'Cook Location',
        selector: (row: Order) => `${row?.event?.location?.street} ${row?.event?.location?.city}`,
      },
      {
        name: 'Chosen Menu',
        selector: (row: Order) => ``,
        cell: MenuButton
      },
      {
        name: 'Withdraw',
        selector: (row: Order) => `${row?.event?.location}`,
        cell: WithdrawButton
      },
    ];

    return cols
  }, [MenuButton, WithdrawButton])

  return (
    <div>
      <div>
        <div>
          <div className='flex gap-2 my-8'>
            <div className='flex gap-4 w-full justify-between items-center'>
              <Text text={'Your Confirmed Orders'} variant='h5' />
            </div>
          </div>
        </div>
      </div>
      <div>
        <DataTable
          highlightOnHover
          onRowClicked={props.onRowClicked}
          columns={columns}
          data={props.orders}
          pagination
        />
      </div>
    </div>
  )
}
