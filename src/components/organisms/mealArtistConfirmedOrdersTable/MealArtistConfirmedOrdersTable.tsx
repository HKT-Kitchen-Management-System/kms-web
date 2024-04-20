'use client'
import { Text } from '@/components/atoms/text';
import { Prisma } from '@prisma/client';
import * as React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import { DateUtils } from '@/utils';
import { ButtonCellWithCb } from '@/components/molecules/buttonCell';
import { useRouter } from 'next/navigation';
import { ConfirmationModal } from '../confirmationModal';

export type Order = Prisma.OrderGetPayload<{ include: { shifts: true, event: true } }>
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
  const [showWithdrawConfirmation, setShowWithdrawConfirmation] = React.useState(false)
  const [currentRow, setCurrentRow] = React.useState<Order | null>(null)
  const router = useRouter()

  const MenuButton = React.useMemo(() => {
    return ButtonCellWithCb({ type: 'tertiary', text: 'Menu', iconRight: 'OpenInNew', onClick: () => { } }, (row: Order) => {
      router.push(`/my-orders/${row.id}`)
    })
  }, [router])

  const WithdrawButton = React.useMemo(() => {
    return ButtonCellWithCb({ type: 'danger', text: 'Withdraw', iconRight: 'OpenInNew', onClick: () => { props.onWithdraw } }, (row: Order) => {
      setCurrentRow(row)
      setShowWithdrawConfirmation(true)
    })
  }, [props.onWithdraw])

  const columns: TableColumn<Order>[] = React.useMemo(() => {
    const cols: TableColumn<Order>[] = [
      {
        name: 'Number',
        selector: (row: Order) => `ORD_${row.id ?? 'Unknown'}`
      },
      {
        name: 'Cook Date',
        selector: (row: Order) => `${DateUtils.getDateTimeString(row.cookStartTime) ?? 'Unknown'}`,
      },
      {
        name: 'Number Of People',
        selector: (row: Order) => `${row.numberOfPeople}`,
      },
      {
        name: 'Cook Location',
        selector: (row: Order) => `${row?.cookLocation ?? "No Kitchen Specified"}`,
      },
      {
        name: 'Chosen Menu',
        selector: (row: Order) => ``,
        cell: MenuButton
      },
      {
        name: 'Withdraw',
        selector: (row: Order) => `${row}`,
        cell: WithdrawButton
      },
    ];

    return cols
  }, [MenuButton, WithdrawButton])

  console.log("ORDERS ", props.orders)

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
      <ConfirmationModal
        open={showWithdrawConfirmation}
        setOpen={setShowWithdrawConfirmation}
        prompt="Are you sure you want to withdraw from this order?"
        content={<Text text='You will no longer be able to participate in this opportunity.' variant='body1' />}
        actions={[{ text: 'Yes', onClick: () => { props.onWithdraw && currentRow && props.onWithdraw(currentRow); setShowWithdrawConfirmation(false) }, type: 'danger' }, { text: 'No', type: 'secondary', onClick: () => { setShowWithdrawConfirmation(false) } }]}
      />
    </div>
  )
}
