import { q, one } from '@/lib/db';
import ResourceManager from '@/components/admin/ResourceManager';
import MapImageForm from '@/components/admin/MapImageForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'مدیریت نقشه | پنل مدیریت' };

export default async function AdminMapPage() {
  const [layers, markers, setting, gangs, territories] = await Promise.all([
    q('SELECT id, name, kind, color, is_visible, sort_order FROM map_layers ORDER BY sort_order ASC'),
    q(
      `SELECT id, layer_id, label, icon, color, x, y, gang_id, territory_id, note
         FROM map_markers ORDER BY id ASC LIMIT 400`
    ),
    one("SELECT value FROM site_settings WHERE key = 'map_image_url'"),
    q('SELECT id, name FROM gangs ORDER BY name ASC'),
    q('SELECT id, name FROM gang_territories ORDER BY name ASC'),
  ]);

  const layerOptions = layers.map((l) => ({ value: l.id, label: l.name }));
  const gangOptions = gangs.map((g) => ({ value: g.id, label: g.name }));
  const territoryOptions = territories.map((t) => ({ value: t.id, label: t.name }));

  return (
    <div className="space-y-6">
      <header>
        <span className="kicker">مدیریت اومگا</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">مدیریت نقشه شهر</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          تصویر نقشه، لایه‌های نمایش و نشانگرهای کلن‌ها را مدیریت کنید. مختصات به درصد (۰ تا ۱۰۰) است.
        </p>
      </header>

      <MapImageForm initialUrl={setting?.value || ''} />

      <ResourceManager
        resource="mapLayers"
        title="لایه‌های نقشه"
        description="هر لایه یک نوع داده روی نقشه را نمایش می‌دهد."
        initialRows={layers}
        columns={[
          { key: 'id', label: 'شناسه', type: 'num' },
          { key: 'name', label: 'نام لایه' },
          { key: 'kind', label: 'نوع' },
          { key: 'color', label: 'رنگ', type: 'color' },
          { key: 'is_visible', label: 'نمایش پیش‌فرض', type: 'bool' },
        ]}
        fields={[
          { key: 'name', label: 'نام لایه', type: 'text' },
          {
            key: 'kind',
            label: 'نوع',
            type: 'select',
            options: [
              { value: 'clan', label: 'کلن‌ها' },
              { value: 'house', label: 'خانه‌ها' },
              { value: 'territory', label: 'قلمروها' },
              { value: 'level', label: 'سطح قلمرو' },
            ],
          },
          { key: 'color', label: 'رنگ (هگز)', type: 'text', placeholder: '#75A7FF' },
          { key: 'is_visible', label: 'نمایش پیش‌فرض', type: 'checkbox', hint: 'در ابتدا روشن باشد' },
          { key: 'sort_order', label: 'ترتیب', type: 'number' },
        ]}
      />

      <ResourceManager
        resource="mapMarkers"
        title="نشانگرهای نقشه"
        description="مقر کلن‌ها و نقاط مهم روی نقشه؛ X و Y درصدی هستند."
        initialRows={markers}
        columns={[
          { key: 'id', label: 'شناسه', type: 'num' },
          { key: 'label', label: 'عنوان' },
          { key: 'layer_id', label: 'لایه', type: 'lookup', options: layerOptions },
          { key: 'gang_id', label: 'کلن', type: 'lookup', options: gangOptions },
          { key: 'color', label: 'رنگ', type: 'color' },
          { key: 'x', label: 'X', type: 'num' },
          { key: 'y', label: 'Y', type: 'num' },
        ]}
        fields={[
          { key: 'label', label: 'عنوان نشانگر', type: 'text' },
          { key: 'layer_id', label: 'لایه', type: 'select', options: layerOptions },
          { key: 'gang_id', label: 'کلن مرتبط', type: 'select', options: gangOptions },
          { key: 'territory_id', label: 'قلمرو مرتبط', type: 'select', options: territoryOptions },
          { key: 'icon', label: 'آیکن', type: 'text', placeholder: 'skull' },
          { key: 'color', label: 'رنگ (هگز)', type: 'text', placeholder: '#75A7FF' },
          { key: 'x', label: 'مختصات X (درصد)', type: 'number' },
          { key: 'y', label: 'مختصات Y (درصد)', type: 'number' },
          { key: 'note', label: 'یادداشت', type: 'textarea' },
        ]}
      />
    </div>
  );
}
