-- Omega RolePlay — starter content

INSERT INTO departments (slug, name_fa, name_en, color, icon, description, is_open, sort_order) VALUES
  ('justice', 'ارگان دادگستری', 'Justice Department', '#A98AFF', 'scale', 'دادگاه، وکالت و امور قضایی شهر', true, 1),
  ('police', 'ارگان نظامی', 'Law Enforcement Department', '#69A8FF', 'shield', 'حفظ نظم و امنیت شهر', true, 2),
  ('medic', 'ارگان مدیک', 'Medic Department', '#FF6687', 'heart', 'امداد، درمان و نجات شهروندان', true, 3),
  ('mechanic', 'ارگان مکانیکی', 'Mechanic Department', '#FF984D', 'wrench', 'تعمیر و خدمات خودرو', true, 4),
  ('taxi', 'ارگان تاکسیرانی', 'Taxi Department', '#F6D34D', 'car', 'حمل‌ونقل و جابه‌جایی در سطح شهر', true, 5)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO gangs (slug, name, leader, members_count, status, color, description, image_url) VALUES
  ('black-sun', 'بلک سان', 'Daniel_Reyes', 24, 'recruiting', '#A98AFF', 'گنگ خیابانی مسلط بر منطقه جنوبی شهر با ساختار سازمانی سخت‌گیرانه.', '/images/gang-alley.jpg'),
  ('east-side', 'ایست ساید', 'Marco_Ventura', 18, 'active', '#69A8FF', 'کنترل بنادر و مسیرهای قاچاق در شرق شهر.', '/images/city-street.jpg'),
  ('red-line', 'رد لاین', 'Sara_Kovacs', 31, 'active', '#FF6687', 'بزرگ‌ترین شبکه توزیع در مرکز شهر با نفوذ گسترده.', '/images/gallery-event.jpg'),
  ('ghost-unit', 'گوست یونیت', 'Omid_Rashid', 12, 'inactive', '#929BAB', 'گروهی کوچک و مخفی که بیشتر در سایه فعالیت می‌کند.', '/images/garage-mechanic.jpg'),
  ('omega-kings', 'اومگا کینگز', 'Ali_Shahbazi', 27, 'recruiting', '#F6D34D', 'گنگ قدیمی شهر با پایگاه ثابت و اعتبار تاریخی.', '/images/hero-city.jpg'),
  ('neon-wolves', 'نئون وولوز', 'Reza_Moradi', 21, 'active', '#18D8F2', 'گنگ جوان و پرانرژی که روی مسابقات خیابانی سرمایه‌گذاری می‌کند.', '/images/taxi-night.jpg')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO gang_territories (gang_id, name, area_label, color, x, y, size, note)
SELECT g.id, t.name, t.area_label, g.color, t.x, t.y, t.size, t.note
FROM (VALUES
  ('black-sun', 'محله جنوبی', 'Southside', 34, 62, 16, 'پایگاه اصلی بلک سان'),
  ('east-side', 'بندر شرقی', 'East Docks', 76, 44, 15, 'مسیر اصلی قاچاق'),
  ('red-line', 'مرکز شهر', 'Downtown', 51, 40, 14, 'منطقه تجاری پرترافیک'),
  ('omega-kings', 'تپه اومگا', 'Omega Hills', 22, 30, 13, 'مقر قدیمی گنگ'),
  ('neon-wolves', 'بزرگراه شمالی', 'North Highway', 60, 18, 12, 'مسابقات خیابانی شبانه'),
  ('ghost-unit', 'کارگاه غرب', 'West Yard', 15, 74, 10, 'منطقه صنعتی متروکه')
) AS t(slug, name, area_label, x, y, size, note)
JOIN gangs g ON g.slug = t.slug
WHERE NOT EXISTS (SELECT 1 FROM gang_territories);

INSERT INTO recruitment_ads (title, type, gang_id, department_id, description, requirements, capacity, filled, contact_name, image_url, status, published_at)
SELECT v.title, v.type, g.id, d.id, v.description, v.requirements, v.capacity, v.filled, v.contact_name, v.image_url, 'open', now() - (v.days || ' days')::interval
FROM (VALUES
  ('عضویت‌گیری بلک سان — تیم خیابانی', 'gang', 'black-sun', NULL, 'به دنبال بازیکنانی با تجربه رول‌پلی سنگین برای تیم خیابانی و مدیریت منابع هستیم.', 'حداقل ۴۰ ساعت بازی، آشنایی کامل با قوانین، میکروفن سالم، حضور در سه ایونت هفتگی', 8, 3, 'Daniel_Reyes', '/images/gang-alley.jpg', 4),
  ('گنگ ایست ساید — بخش بنادر', 'gang', 'east-side', NULL, 'برای کنترل مسیرهای بندری و حمل محموله به نیروی مطمئن نیاز داریم.', 'حداقل ۳۰ ساعت بازی، سن شخصیت بالای ۲۰، سابقه نداشتن بن', 6, 2, 'Marco_Ventura', '/images/city-street.jpg', 9),
  ('رد لاین — تیم توزیع مرکز شهر', 'gang', 'red-line', NULL, 'گسترش شبکه توزیع در مرکز شهر؛ اولویت با بازیکنانی که تجربه اقتصادی دارند.', 'حداقل ۵۰ ساعت بازی، آشنایی با سیستم اقتصاد، تعهد به ایونت‌های گنگ', 10, 7, 'Sara_Kovacs', '/images/gallery-event.jpg', 2),
  ('جذب نیرو برای ارگان مکانیکی', 'job', NULL, 'mechanic', 'کارگاه مرکزی به مکانیک ماهر برای شیفت‌های شب نیاز دارد.', 'آشنایی با سیستم تعمیرات، حداقل ۲۰ ساعت بازی، پاسخگویی در دیسکورد', 5, 1, 'Mechanic HQ', '/images/garage-mechanic.jpg', 6),
  ('استخدام راننده تاکسی شیفت شب', 'job', NULL, 'taxi', 'تیم تاکسیرانی برای پوشش مسیرهای شبانه راننده جذب می‌کند.', 'گواهی‌نامه معتبر درون بازی، حداقل ۱۵ ساعت بازی، رعایت قوانین رانندگی', 12, 5, 'Taxi Dispatch', '/images/taxi-night.jpg', 1),
  ('اومگا کینگز — تیم حفاظت', 'gang', 'omega-kings', NULL, 'برای تیم حفاظت از پایگاه و ترانسفر محموله نیرو جذب می‌کنیم.', 'حداقل ۳۵ ساعت بازی، تجربه PvP، حضور منظم در تمرین‌ها', 4, 1, 'Ali_Shahbazi', '/images/hero-city.jpg', 12)
) AS v(title, type, gang_slug, dept_slug, description, requirements, capacity, filled, contact_name, image_url, days)
LEFT JOIN gangs g ON g.slug = v.gang_slug
LEFT JOIN departments d ON d.slug = v.dept_slug
WHERE NOT EXISTS (SELECT 1 FROM recruitment_ads);

INSERT INTO players (character_name, player_uid, avatar_url, rank_title, level, hours_played, gang_id, department_id, wealth, events_joined, status)
SELECT v.character_name, v.player_uid, v.avatar_url, v.rank_title, v.level, v.hours_played, g.id, d.id, v.wealth, v.events_joined, 'active'
FROM (VALUES
  ('Daniel Reyes', 'OMG-1001', '/images/players/p1.jpg', 'لیدر گنگ', 42, 812, 'black-sun', NULL, 1850000, 64),
  ('Sara Kovacs', 'OMG-1002', '/images/players/p2.jpg', 'لیدر گنگ', 39, 764, 'red-line', NULL, 2400000, 71),
  ('Marco Ventura', 'OMG-1003', '/images/players/p3.jpg', 'لیدر گنگ', 33, 611, 'east-side', NULL, 1320000, 48),
  ('Ali Shahbazi', 'OMG-1004', '/images/players/p4.jpg', 'لیدر گنگ', 37, 703, 'omega-kings', NULL, 1980000, 59),
  ('Reza Moradi', 'OMG-1005', NULL, 'لیدر گنگ', 29, 512, 'neon-wolves', NULL, 980000, 37),
  ('Nima Farahani', 'OMG-1006', NULL, 'افسر ارشد', 35, 648, NULL, 'police', 1210000, 52),
  ('Elham Sadeghi', 'OMG-1007', NULL, 'پزشک ارشد', 31, 590, NULL, 'medic', 870000, 44),
  ('Kian Rostami', 'OMG-1008', NULL, 'مکانیک ارشد', 26, 402, NULL, 'mechanic', 640000, 29),
  ('Parisa Amini', 'OMG-1009', NULL, 'وکیل دادگستری', 34, 566, NULL, 'justice', 1520000, 41),
  ('Amir Tabatabai', 'OMG-1010', NULL, 'راننده تاکسی', 22, 318, NULL, 'taxi', 410000, 22),
  ('Hasti Karimi', 'OMG-1011', NULL, 'عضو رد لاین', 24, 356, 'red-line', NULL, 520000, 26),
  ('Sina Ahmadi', 'OMG-1012', NULL, 'عضو ایست ساید', 21, 287, 'east-side', NULL, 380000, 19)
) AS v(character_name, player_uid, avatar_url, rank_title, level, hours_played, gang_slug, dept_slug, wealth, events_joined)
LEFT JOIN gangs g ON g.slug = v.gang_slug
LEFT JOIN departments d ON d.slug = v.dept_slug
WHERE NOT EXISTS (SELECT 1 FROM players);

INSERT INTO gallery (title, category, media_type, url) VALUES
  ('نمای شبانه شهر اومگا', 'environment', 'image', '/images/hero-city.jpg'),
  ('خیابان اصلی در ساعت شلوغی', 'environment', 'image', '/images/city-street.jpg'),
  ('کوچه‌های جنوبی', 'environment', 'image', '/images/gang-alley.jpg'),
  ('کارگاه مکانیکی مرکزی', 'environment', 'image', '/images/garage-mechanic.jpg'),
  ('گشت شبانه پلیس', 'events', 'image', '/images/police-night.jpg'),
  ('ایونت مسابقه خیابانی', 'events', 'image', '/images/gallery-event.jpg'),
  ('تیم امداد در عملیات', 'events', 'image', '/images/medic-ambulance.jpg'),
  ('شب تاکسیرانی', 'players', 'image', '/images/taxi-night.jpg'),
  ('پرتره بازیکنان', 'players', 'image', '/images/gallery-player.jpg'),
  ('ویدئوی معرفی شهر', 'videos', 'video', '/images/hero-city.jpg')
ON CONFLICT DO NOTHING;

INSERT INTO news (title, body, image_url, published_at)
SELECT v.title, v.body, v.image_url, now() - (v.days || ' days')::interval
FROM (VALUES
  ('افتتاح ارگان دادگستری', 'سیستم دادگاه و وکالت شهر اومگا رسماً آغاز به کار کرد. از این پس پرونده‌های قضایی به صورت کامل درون بازی بررسی می‌شوند.', '/images/justice-court.jpg', 3),
  ('به‌روزرسانی اقتصاد شهر', 'درآمد جاب‌های قانونی و قیمت خودروها بازتنظیم شد تا تعادل اقتصادی شهر حفظ شود.', '/images/city-street.jpg', 8),
  ('ایونت بزرگ آخر هفته', 'مسابقه خیابانی و نمایش خودروها جمعه شب در بزرگراه شمالی برگزار می‌شود.', '/images/gallery-event.jpg', 12)
) AS v(title, body, image_url, days)
WHERE NOT EXISTS (SELECT 1 FROM news);

INSERT INTO server_status (is_online, players_online, max_players, api_url, source)
SELECT false, 0, 128, NULL, 'manual'
WHERE NOT EXISTS (SELECT 1 FROM server_status);

INSERT INTO activity_samples (label, players) VALUES
  ('شنبه', 84), ('یکشنبه', 96), ('دوشنبه', 78), ('سه‌شنبه', 102),
  ('چهارشنبه', 118), ('پنجشنبه', 121), ('جمعه', 127)
ON CONFLICT DO NOTHING;

INSERT INTO site_settings (key, value, label, group_name) VALUES
  ('site_name', 'Omega RolePlay', 'نام سایت', 'general'),
  ('brand_fa', 'اومگا', 'نام فارسی برند', 'general'),
  ('tagline', 'هر شب، یک داستان تازه در شهر اومگا', 'شعار سایت', 'general'),
  ('discord_url', 'https://discord.gg/omega', 'لینک دیسکورد', 'social'),
  ('telegram_url', 'https://t.me/omega', 'لینک تلگرام', 'social'),
  ('instagram_url', 'https://instagram.com/omega', 'لینک اینستاگرام', 'social'),
  ('twitch_url', 'https://twitch.tv/omega', 'لینک توییچ', 'social'),
  ('connect_url', 'vmp://connect/omega', 'لینک اتصال به سرور', 'game'),
  ('server_api_url', '', 'آدرس API وضعیت سرور', 'game'),
  ('support_email', 'support@omega-rp.ir', 'ایمیل پشتیبانی', 'general')
ON CONFLICT (key) DO NOTHING;

INSERT INTO users (username, email, password_hash, display_name, role, player_uid)
VALUES
  ('admin', 'admin@omega-rp.ir', 'scrypt$bb5d5c4f82acceed56bb38666b7e2874$b567998552a1ad48a790247f16ce7046367f8ab111f014fd782d9e8b7fbd90f2c418a28a301fe9658323d793642a6f669188acacc7784e4d34c797d59740b572', 'مدیر کل', 'admin', 'OMG-0001'),
  ('player', 'player@omega-rp.ir', 'scrypt$cfc234593d62416700d51138b1c12997$e12929343303190db96641ae16c414d0a7d5a61833a91bb3d25acc16802ddce4d525960c2371f1a733c7ac1762f314197785aef53522af27af17b1699da3cdad', 'دنیل ریس', 'user', 'OMG-1001')
ON CONFLICT (username) DO NOTHING;

INSERT INTO notifications (user_id, title, body)
SELECT NULL, 'خوش آمدید به اومگا رول‌پلی', 'برای شروع، قوانین شهر را بخوانید و در دیسکورد عضو شوید.'
WHERE NOT EXISTS (SELECT 1 FROM notifications);

-- ============ Clan / territory expansion seed ============

UPDATE gang_territories t SET
  zone = v.zone, level = v.level, power = v.power
FROM (VALUES
  ('محله جنوبی', 'Southside', 4, 780),
  ('بندر شرقی', 'East Docks', 3, 640),
  ('مرکز شهر', 'Downtown', 5, 920),
  ('تپه اومگا', 'Omega Hills', 4, 700),
  ('بزرگراه شمالی', 'North Highway', 2, 430),
  ('کارگاه غرب', 'West Yard', 1, 260)
) AS v(name, zone, level, power)
WHERE t.name = v.name;

UPDATE gangs g SET tag = v.tag, level = v.level
FROM (VALUES
  ('black-sun', 'BSN', 4),
  ('east-side', 'EST', 3),
  ('red-line', 'RDL', 5),
  ('ghost-unit', 'GHO', 2),
  ('omega-kings', 'OMK', 4),
  ('neon-wolves', 'NWL', 3)
) AS v(slug, tag, level)
WHERE g.slug = v.slug;

INSERT INTO houses (territory_id, owner_gang_id, name, house_number, zone, power, price, status)
SELECT t.id, t.gang_id,
       'خانه شماره ' || (t.id * 10 + s.i),
       (t.id * 10 + s.i)::text,
       t.zone,
       55 + ((t.id * 17 + s.i * 23) % 95),
       250000 + s.i * 90000,
       CASE WHEN s.i = 4 AND t.id % 3 = 0 THEN 'for_sale' ELSE 'owned' END
FROM gang_territories t
CROSS JOIN generate_series(1, 4) AS s(i)
WHERE NOT EXISTS (SELECT 1 FROM houses);

INSERT INTO territory_ownership (territory_id, gang_id, acquired_at, note)
SELECT t.id, t.gang_id, now() - interval '60 days', 'واگذاری اولیه قلمرو'
FROM gang_territories t
WHERE t.gang_id IS NOT NULL
  AND NOT EXISTS (SELECT 1 FROM territory_ownership);

INSERT INTO clan_wars (attacker_gang_id, defender_gang_id, territory_id, scheduled_at, status, attacker_score, defender_score, winner_gang_id, notes)
SELECT a.id, d.id, t.id, w.when_at, w.status, w.att, w.def,
       CASE WHEN w.status = 'finished' AND w.att > w.def THEN a.id
            WHEN w.status = 'finished' AND w.def > w.att THEN d.id END,
       w.notes
FROM (VALUES
  ('red-line', 'black-sun', 'مرکز شهر', now() - interval '21 days', 'finished', 3, 1, 'نبرد شبانه بر سر خانه‌های مرکزی'),
  ('omega-kings', 'east-side', 'تپه اومگا', now() - interval '16 days', 'finished', 2, 2, 'تساوی؛ قلمرو دست نخورد'),
  ('neon-wolves', 'ghost-unit', 'بزرگراه شمالی', now() - interval '11 days', 'finished', 4, 0, 'تسخیر کامل بزرگراه شمالی'),
  ('black-sun', 'red-line', 'محله جنوبی', now() - interval '7 days', 'finished', 1, 3, 'بلک سان نتوانست مرکز شهر را حفظ کند'),
  ('east-side', 'omega-kings', 'بندر شرقی', now() - interval '3 days', 'finished', 3, 2, 'نبرد بندری با اختلاف یک امتیاز'),
  ('ghost-unit', 'neon-wolves', 'کارگاه غرب', now() - interval '1 day', 'finished', 0, 2, 'نئون وولوز کارگاه غرب را گرفت'),
  ('red-line', 'omega-kings', 'مرکز شهر', now() + interval '2 days', 'scheduled', 0, 0, 'نبرد برنامه‌ریزی‌شده برای کنترل مرکز شهر'),
  ('neon-wolves', 'black-sun', 'بزرگراه شمالی', now() + interval '4 days', 'scheduled', 0, 0, 'درخواست رسمی بلک سان برای بازپس‌گیری بزرگراه'),
  ('east-side', 'ghost-unit', 'بندر شرقی', now() + interval '6 days', 'scheduled', 0, 0, 'نبرد تثبیتی برای بندر شرقی')
) AS w(a_slug, d_slug, terr, when_at, status, att, def, notes)
JOIN gangs a ON a.slug = w.a_slug
JOIN gangs d ON d.slug = w.d_slug
LEFT JOIN gang_territories t ON t.name = w.terr
WHERE NOT EXISTS (SELECT 1 FROM clan_wars);

INSERT INTO war_results (war_id, winner_gang_id, score_attacker, score_defender, notes)
SELECT w.id, w.winner_gang_id, w.attacker_score, w.defender_score, w.notes
FROM clan_wars w
WHERE w.status = 'finished'
  AND NOT EXISTS (SELECT 1 FROM war_results);

INSERT INTO war_participants (war_id, gang_id, members_count, score)
SELECT w.id, x.gang_id, x.members, x.score
FROM clan_wars w
JOIN LATERAL (VALUES
  (w.attacker_gang_id, 12, w.attacker_score),
  (w.defender_gang_id, 10, w.defender_score)
) AS x(gang_id, members, score) ON true
WHERE NOT EXISTS (SELECT 1 FROM war_participants);

INSERT INTO forced_purchases (house_id, previous_owner_gang_id, new_owner_gang_id, previous_owner_name, price, purchased_at, status, notes)
SELECT h.id, h.owner_gang_id, buyer.id, prev.name, h.price, fp.when_at, fp.status, fp.notes
FROM (VALUES
  ('خانه شماره 11', 'red-line', 'black-sun', 'بلک سان', now() - interval '25 days', 'completed', 'خرید اجباری پس از رأی دادگاه شهر'),
  ('خانه شماره 32', 'east-side', 'omega-kings', 'اومگا کینگز', now() - interval '19 days', 'completed', 'واگذاری اجباری به دلیل نقض قوانین قلمرو'),
  ('خانه شماره 43', 'omega-kings', 'red-line', 'رد لاین', now() - interval '12 days', 'completed', 'معامله اجباری با حکم ستاد مدیریت'),
  ('خانه شماره 24', 'black-sun', 'neon-wolves', 'نئون وولوز', now() - interval '6 days', 'completed', 'خرید اجباری خانه‌های حاشیه بزرگراه'),
  ('خانه شماره 53', 'neon-wolves', 'east-side', 'ایست ساید', now() - interval '2 days', 'pending', 'در انتظار تأیید نهایی مدیریت'),
  ('خانه شماره 14', 'ghost-unit', 'red-line', 'رد لاین', now() - interval '1 day', 'cancelled', 'درخواست لغو شد توسط شورای کلن‌ها')
) AS fp(house_name, prev_slug, buyer_slug, prev_label, when_at, status, notes)
JOIN houses h ON h.name = fp.house_name
JOIN gangs prev ON prev.slug = fp.prev_slug
JOIN gangs buyer ON buyer.slug = fp.buyer_slug
WHERE NOT EXISTS (SELECT 1 FROM forced_purchases);

INSERT INTO map_layers (name, kind, color, is_visible, sort_order) VALUES
  ('کلن‌ها', 'clan', '#18D8F2', true, 1),
  ('همه خانه‌ها', 'house', '#A98AFF', true, 2),
  ('قلمروها', 'territory', '#69A8FF', true, 3),
  ('سطح قلمرو', 'level', '#F6D34D', false, 4)
ON CONFLICT DO NOTHING;

INSERT INTO map_markers (layer_id, label, icon, color, x, y, gang_id, territory_id, note)
SELECT l.id, g.name, 'skull', g.color, t.x, t.y, g.id, t.id, 'مقر فرماندهی ' || g.name
FROM gangs g
JOIN gang_territories t ON t.gang_id = g.id
JOIN map_layers l ON l.kind = 'clan'
WHERE NOT EXISTS (SELECT 1 FROM map_markers);

INSERT INTO site_settings (key, value, label, group_name)
VALUES ('map_image_url', '', 'تصویر نقشه شهر', 'map')
ON CONFLICT (key) DO NOTHING;
