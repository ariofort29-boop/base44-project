import { q } from '@/lib/db';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'وضعیت سرور | پنل مدیریت' };

export default async function AdminStatusPage() {
  const rows = await q(
    `SELECT id, is_online, players_online, max_players, api_url, source, checked_at
       FROM server_status ORDER BY id DESC LIMIT 300`
  );

  return (
    <div className="space-y-6">
      <header>
        <span className="kicker">مدیریت اومگا</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">وضعیت سرور</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          ثبت و ویرایش رکوردهای وضعیت سرور اومگا؛ آخرین رکورد روی صفحه اصلی نمایش داده می‌شود.
        </p>
      </header>

      <ResourceManager
        resource="status"
        title="رکوردهای وضعیت"
        description="با «منبع» مشخص کنید که این وضعیت دستی ثبت شده یا از API سرور خوانده شده است."
        initialRows={rows}
        columns={[
          { key: 'id', label: 'شناسه', type: 'num' },
          { key: 'is_online', label: 'آنلاین', type: 'bool' },
          { key: 'players_online', label: 'بازیکنان آنلاین', type: 'num' },
          { key: 'max_players', label: 'حداکثر', type: 'num' },
          { key: 'source', label: 'منبع' },
          { key: 'checked_at', label: 'زمان ثبت', type: 'datetime' },
        ]}
        fields={[
          { key: 'is_online', label: 'سرور آنلاین است', type: 'checkbox', hint: 'سرور در حال حاضر آنلاین است' },
          { key: 'players_online', label: 'بازیکنان آنلاین', type: 'number' },
          { key: 'max_players', label: 'حداکثر بازیکن', type: 'number' },
          { key: 'api_url', label: 'آدرس API', type: 'url', placeholder: 'https://api.example.com/status' },
          {
            key: 'source',
            label: 'منبع',
            type: 'select',
            options: [
              { value: 'manual', label: 'دستی' },
              { value: 'api', label: 'API' },
            ],
          },
        ]}
      />
    </div>
  );
}
