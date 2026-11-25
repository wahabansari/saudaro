'use client';

import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { UserMenu } from '@/components/ui/UserMenu';
import { Sheet } from '@/components/ui/Sheet';
import { Combobox } from '@/components/ui/Combobox';
import { Input } from '@/components/ui/Input';
import { Dialog } from '@/components/ui/Dialog';
import { Statistic } from '@/components/ui/Statistic';

const COUNTRIES = [
  { value: 'SA', label: 'Saudi Arabia' },
  { value: 'AE', label: 'United Arab Emirates' },
  { value: 'US', label: 'United States' },
];

export default function DashboardPage() {
  const { user, logout, hasPermission } = useAuth();

  return (
    <div className="min-h-screen bg-grey-50">
      {/* Header */}
      <header className="bg-primary-900 text-white px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-xl font-bold">SAUDARO</div>
          </div>
          <div className="flex items-center gap-4">
            <Combobox
              options={COUNTRIES.map(c => ({ value: c.value, label: c.label }))}
              label="Company"
              defaultValue="SA"
            />
            <Input
              placeholder="Search..."
              icon="search"
              size="sm"
              className="w-64"
            />
            <UserMenu name={user?.userId?.slice(0, 2) || 'U'} email={user?.userId ?? ''} onSignOut={() => logout()} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-ink-900 mb-8">Dashboard</h1>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
          <Statistic label="Total Companies" value="12" delta="+12%" trend="up" />
          <Statistic label="Active RFQs" value="24" delta="+5%" trend="up" />
          <Statistic label="Pending Quotes" value="8" delta="-2%" trend="down" />
          <Statistic label="Completed Deals" value="3" delta="+20%" trend="up" />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <h3 className="font-semibold mb-4">Create RFQ</h3>
            <p className="text-sm text-ink-600 mb-4">Request quotation from suppliers</p>
            <Button variant="primary" className="w-full">
              Create RFQ
            </Button>
          </Card>
          <Card>
            <h3 className="font-semibold mb-4">Browse Catalog</h3>
            <p className="text-sm text-ink-600 mb-4">Explore supplier products</p>
            <Button variant="secondary" className="w-full">
              Browse
            </Button>
          </Card>
          <Card>
            <h3 className="font-semibold mb-4">Messages</h3>
            <p className="text-sm text-ink-600 mb-4">Supplier conversations</p>
            <Button variant="outline" className="w-full">
              View Messages
            </Button>
          </Card>
        </div>

        {/* Permission-gated content */}
        {hasPermission('rfq.create') && (
          <Card className="mb-8">
            <h3 className="font-semibold mb-4">Recent RFQs</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-grey-200">
                    <th className="text-left pb-2 text-ink-600">RFQ ID</th>
                    <th className="text-left pb-2 text-ink-600">Title</th>
                    <th className="text-left pb-2 text-ink-600">Status</th>
                    <th className="text-left pb-2 text-ink-600">Created</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-grey-100">
                    <td className="py-3 text-ink-900">RFQ-001</td>
                    <td className="py-3 text-ink-900">Industrial Steel Pipes</td>
                    <td className="py-3">
                      <Badge tone="neutral">Open</Badge>
                    </td>
                    <td className="py-3 text-ink-500">2 hours ago</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* Create Company Sheet (permission gated) */}
        {hasPermission('company.manage') && (
          <Sheet
            trigger={<Button variant="outline">Create Company</Button>}
            title="Create New Company"
          >
            <form className="space-y-4">
              <Input label="Company Name" placeholder="Acme Trading LLC" />
              <Input label="Country Code" placeholder="SA" maxLength={2} />
              <Button type="submit" className="w-full">Create</Button>
            </form>
          </Sheet>
        )}

        {/* Delete Confirmation Dialog */}
        <Dialog
          trigger={<Button variant="danger" size="sm">Delete Item</Button>}
          title="Confirm Delete"
          actions={<Button variant="danger">Delete</Button>}
        >
          Are you sure you want to delete this item? This action cannot be undone.
        </Dialog>
      </main>
    </div>
  );
}