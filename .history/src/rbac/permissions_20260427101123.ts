export const PERMISSIONS = {
  CREATE_ORDER: 'create_order',
  TRACK_ORDER: 'track_order',
  VIEW_HISTORY: 'view_history',
  MAKE_PAYMENT: 'make_payment',
  EDIT_PROFILE: 'edit_profile',

  VIEW_ASSIGNED_ORDERS: 'view_assigned_orders',
  UPDATE_STATUS_PICKED_UP: 'update_status_picked_up',
  UPDATE_STATUS_DELIVERING: 'update_status_delivering',
  UPDATE_STATUS_DELIVERED: 'update_status_delivered',
  CALL_CUSTOMER: 'call_customer',
  UPLOAD_PROOF: 'upload_proof',

  VIEW_ROUTE: 'view_route',
  VIEW_ASSIGNED_PARCELS: 'view_assigned_parcels',
  UPDATE_STATUS_IN_TRANSIT: 'update_status_in_transit',
  CONFIRM_ARRIVAL: 'confirm_arrival',

  RECEIVE_PARCEL: 'receive_parcel',
  PRINT_LABEL: 'print_label',
  ASSIGN_TO_ROUTE: 'assign_to_route',
  CREATE_ORDER_FOR_CUSTOMER: 'create_order_for_customer',
  UPDATE_STATUS_RECEIVED: 'update_status_received',
  UPDATE_STATUS_READY_TO_SHIP: 'update_status_ready_to_ship',

  VIEW_ALL_ORDERS: 'view_all_orders',
  MANAGE_USERS: 'manage_users',
  ASSIGN_ROLES: 'assign_roles',
  MONITOR_DELIVERY: 'monitor_delivery',
  VIEW_REPORTS: 'view_reports',
  MANAGE_PRICING: 'manage_pricing',

  SYSTEM_CONFIG: 'system_config',
  MANAGE_BRANCHES: 'manage_branches',
  MANAGE_PAYMENT_GATEWAY: 'manage_payment_gateway',
}

export type Permission = keyof typeof PERMISSIONS | string

export const ALL_PERMISSIONS = Object.values(PERMISSIONS)
