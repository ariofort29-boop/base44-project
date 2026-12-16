import { q } from '@/lib/db';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'قلمروها | پنل مدیریت' };

export default async function AdminTerritoriesPage() {
  const [rows, gangs] = await Promise.all([
    q(
      `SELECT id, gang_id, name, area_label, color, x, y, size, note
         FROM gang_territories ORDER BY size DESC LIMIT 300`
    ),
    q('SELECT id, name FROM gangs ORDER BY name ASC'),
  ]);

  const gangOptions = gangs.map((g) => ({ value: g.id, label: g.name }));

  return (
    <div className="space-y-6">
      <header>
        <span className="kicker">مدیریت اومگا</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">قلمروها</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          مدیریت نقشه قلمروهای تحت کنترل گنگ‌ها در شهر اومگا.
        </p>
      </header>

      <ResourceManager
        resource="territories"
        title="فهرست قلمروها"
        description="مختصات و اندازه هر قلمرو روی نقشه شهر را می‌توانید اینجا ویرایش کنید."
        initialRows={rows}
        columns={[
          { key: 'id', label: 'شناسه', type: 'num' },
          { key: 'name', label: 'نام قلمرو' },
          { key: 'area_label', label: 'محله' },
          { key: 'gang_id', label: 'گنگ', type: 'lookup', options: gangOptions },
          { key: 'color', label: 'رنگ', type: 'color' },
          { key: 'size', label: 'مساحت', type: 'num' },
        ]}
        fields={[
          { key: 'name', label: 'نام قلمرو', type: 'text' },
          { key: 'area_label', label: 'محله', type: 'text' },
          { key: 'gang_id', label: 'گنگ مالک', type: 'select', options: gangOptions },
          { key: 'color', label: 'رنگ (هگز)', type: 'text', placeholder: '#75A7FF' },
          { key: 'x', label: 'مختصات X', type: 'number' },
          { key: 'y', label: 'مختصات Y', type: 'number' },
          { key: 'size', label: 'مساحت', type: 'number' },
          { key: 'zone', label: 'منطقه (Zone)', type: 'text' },
          { key: 'level', label: 'سطح قلمرو (۱ تا ۵)', type: 'number' },
          { key: 'power', label: 'قدرت قلمرو', type: 'number' },
          { key: 'note', label: 'یادداشت', type: 'textarea' },
        ]}
      />
    </div>
  );
}
