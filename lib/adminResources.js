/**
 * Whitelisted admin resources. Only the columns listed here can ever be
 * written through /api/admin/*, so no client payload can touch other columns.
 */
export const RESOURCES = {
  users: {
    table: 'users',
    label: 'کاربران',
    order: 'created_at DESC',
    fields: {
      username: 'text',
      email: 'text',
      display_name: 'text',
      role: 'text',
      player_uid: 'text',
      bio: 'text',
      discord: 'text',
      avatar_url: 'text',
    },
  },
  departments: {
    table: 'departments',
    label: 'ارگان‌ها',
    order: 'sort_order ASC',
    fields: {
      slug: 'text',
      name_fa: 'text',
      name_en: 'text',
      color: 'text',
      icon: 'text',
      description: 'text',
      is_open: 'bool',
      sort_order: 'int',
    },
  },
  gangs: {
    table: 'gangs',
    label: 'گنگ‌ها',
    order: 'members_count DESC',
    fields: {
      slug: 'text',
      name: 'text',
      leader: 'text',
      members_count: 'int',
      status: 'text',
      color: 'text',
      description: 'text',
      image_url: 'text',
      logo_url: 'text',
      tag: 'text',
      level: 'int',
    },
  },
  territories: {
    table: 'gang_territories',
    label: 'قلمروها',
    order: 'size DESC',
    fields: {
      gang_id: 'int',
      name: 'text',
      area_label: 'text',
      color: 'text',
      x: 'num',
      y: 'num',
      size: 'num',
      note: 'text',
      level: 'int',
      power: 'int',
      zone: 'text',
    },
  },
  houses: {
    table: 'houses',
    label: 'خانه‌ها',
    order: 'territory_id ASC, id ASC',
    fields: {
      territory_id: 'int',
      owner_gang_id: 'int',
      name: 'text',
      house_number: 'text',
      zone: 'text',
      power: 'int',
      price: 'int',
      status: 'text',
    },
  },
  wars: {
    table: 'clan_wars',
    label: 'جنگ‌های کلن‌ها',
    order: 'scheduled_at DESC',
    fields: {
      attacker_gang_id: 'int',
      defender_gang_id: 'int',
      territory_id: 'int',
      house_id: 'int',
      scheduled_at: 'text',
      status: 'text',
      attacker_score: 'int',
      defender_score: 'int',
      winner_gang_id: 'int',
      notes: 'text',
    },
  },
  warParticipants: {
    table: 'war_participants',
    label: 'شرکت‌کنندگان جنگ',
    order: 'war_id DESC',
    fields: {
      war_id: 'int',
      gang_id: 'int',
      members_count: 'int',
      score: 'int',
    },
  },
  warResults: {
    table: 'war_results',
    label: 'نتایج جنگ',
    order: 'recorded_at DESC',
    fields: {
      war_id: 'int',
      winner_gang_id: 'int',
      score_attacker: 'int',
      score_defender: 'int',
      notes: 'text',
    },
  },
  forcedPurchases: {
    table: 'forced_purchases',
    label: 'خریدهای اجباری',
    order: 'purchased_at DESC',
    fields: {
      house_id: 'int',
      previous_owner_gang_id: 'int',
      new_owner_gang_id: 'int',
      previous_owner_name: 'text',
      price: 'int',
      purchased_at: 'text',
      status: 'text',
      notes: 'text',
    },
  },
  mapLayers: {
    table: 'map_layers',
    label: 'لایه‌های نقشه',
    order: 'sort_order ASC',
    fields: {
      name: 'text',
      kind: 'text',
      color: 'text',
      is_visible: 'bool',
      sort_order: 'int',
    },
  },
  mapMarkers: {
    table: 'map_markers',
    label: 'نشانگرهای نقشه',
    order: 'id ASC',
    fields: {
      layer_id: 'int',
      label: 'text',
      icon: 'text',
      color: 'text',
      x: 'num',
      y: 'num',
      gang_id: 'int',
      territory_id: 'int',
      note: 'text',
    },
  },
  recruitment: {
    table: 'recruitment_ads',
    label: 'آگهی‌ها',
    order: 'published_at DESC',
    fields: {
      title: 'text',
      type: 'text',
      gang_id: 'int',
      department_id: 'int',
      description: 'text',
      requirements: 'text',
      capacity: 'int',
      filled: 'int',
      contact_name: 'text',
      image_url: 'text',
      status: 'text',
    },
  },
  players: {
    table: 'players',
    label: 'بازیکنان',
    order: 'hours_played DESC',
    fields: {
      character_name: 'text',
      player_uid: 'text',
      avatar_url: 'text',
      rank_title: 'text',
      level: 'int',
      hours_played: 'int',
      gang_id: 'int',
      department_id: 'int',
      wealth: 'int',
      events_joined: 'int',
      status: 'text',
    },
  },
  gallery: {
    table: 'gallery',
    label: 'گالری',
    order: 'created_at DESC',
    fields: {
      title: 'text',
      category: 'text',
      media_type: 'text',
      url: 'text',
      thumb_url: 'text',
    },
  },
  applications: {
    table: 'membership_applications',
    label: 'درخواست‌های عضویت',
    order: 'created_at DESC',
    fields: {
      username: 'text',
      player_uid: 'text',
      kind: 'text',
      target_name: 'text',
      message: 'text',
      status: 'text',
      admin_note: 'text',
    },
  },
  tickets: {
    table: 'support_tickets',
    label: 'تیکت‌ها',
    order: 'created_at DESC',
    fields: {
      subject: 'text',
      category: 'text',
      priority: 'text',
      status: 'text',
    },
  },
  news: {
    table: 'news',
    label: 'اخبار',
    order: 'published_at DESC',
    fields: {
      title: 'text',
      body: 'text',
      image_url: 'text',
    },
  },
  status: {
    table: 'server_status',
    label: 'وضعیت سرور',
    order: 'id DESC',
    fields: {
      is_online: 'bool',
      players_online: 'int',
      max_players: 'int',
      api_url: 'text',
      source: 'text',
    },
  },
  settings: {
    table: 'site_settings',
    label: 'تنظیمات',
    order: 'key ASC',
    fields: {
      key: 'text',
      value: 'text',
      label: 'text',
      group_name: 'text',
    },
  },
};

export function coerce(type, value) {
  if (value === '' || value === undefined || value === null) {
    return type === 'bool' ? false : null;
  }
  if (type === 'int') {
    const n = parseInt(value, 10);
    return Number.isFinite(n) ? n : null;
  }
  if (type === 'num') {
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  }
  if (type === 'bool') return value === true || value === 'true' || value === 'on' || value === 1;
  return String(value).slice(0, 8000);
}
