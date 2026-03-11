import { DataTable } from './ui/DataTable';

function formatMoney(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  return n.toLocaleString(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

function ProposalTable({ items = [] }) {
  const columns = [
    {
      header: 'Product Name',
      accessor: 'productName',
      cell: (row) => <span className="font-medium">{row.productName ?? row.product_name ?? '—'}</span>
    },
    {
      header: 'Quantity',
      accessor: 'quantity',
      cell: (row) => row.quantity ?? row.qty ?? '—'
    },
    {
      header: 'Estimated Unit Price',
      accessor: 'estimatedUnitPrice',
      cell: (row) => formatMoney(row.estimatedUnitPrice ?? row.estimated_unit_price ?? row.unitPrice ?? row.unit_price)
    }
  ];

  return <DataTable columns={columns} data={items} />;
}

export default ProposalTable;
