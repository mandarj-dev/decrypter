/** Masked frontend routes and their upstream endpoints. */
export const API_ROUTE_GROUPS = [
  { id: 'SF', label: 'SF routes', baseUrl: 'https://smart-financeapi-dev.shipdelight.com' },
  { id: 'BTP', label: 'BTP routes', baseUrl: '(relative /api proxy)' },
];

/** @typedef {{ group: 'SF' | 'BTP', masked: string, method: string, original: string, name?: string }} ApiRoute */

/** @type {ApiRoute[]} */
export const API_ROUTES = [
  {
    "group": "SF",
    "masked": "6bfc4df2dcc2",
    "method": "",
    "original": "https://smart-financeapi-dev.shipdelight.com/login",
    "name": "AUTH.LOGIN_FULL"
  },
  {
    "group": "SF",
    "masked": "84eeb15ee8a5",
    "method": "",
    "original": "/login",
    "name": "AUTH.LOGIN"
  },
  {
    "group": "SF",
    "masked": "a66670da415f",
    "method": "",
    "original": "/invoices",
    "name": "INVOICES.GET_ALL"
  },
  {
    "group": "SF",
    "masked": "03b14f778990",
    "method": "",
    "original": "/saas/fetch-saas-bills",
    "name": "INVOICES.FETCH_SAAS_BILLS"
  },
  {
    "group": "SF",
    "masked": "2d051922c5c5",
    "method": "",
    "original": "/invoices/:id",
    "name": "INVOICES.GET_BY_ID"
  },
  {
    "group": "SF",
    "masked": "bf3136e117c1",
    "method": "",
    "original": "/invoices/create",
    "name": "INVOICES.CREATE"
  },
  {
    "group": "SF",
    "masked": "42a5b76f1e9e",
    "method": "",
    "original": "/invoices/update/:id",
    "name": "INVOICES.UPDATE"
  },
  {
    "group": "SF",
    "masked": "a4c04b829fba",
    "method": "",
    "original": "/invoices/delete/:id",
    "name": "INVOICES.DELETE"
  },
  {
    "group": "SF",
    "masked": "374769e53d12",
    "method": "",
    "original": "/saas/upload-orders",
    "name": "INVOICES.UPLOAD_ORDERS"
  },
  {
    "group": "SF",
    "masked": "3ea8fa4f271d",
    "method": "",
    "original": "/saas/saas_bill_export",
    "name": "INVOICES.EXPORT_BILL"
  },
  {
    "group": "SF",
    "masked": "3fa0c7dc6c77",
    "method": "",
    "original": "/saas/saas-logs",
    "name": "INVOICES.GET_LOGS"
  },
  {
    "group": "SF",
    "masked": "75b71bff94cd",
    "method": "",
    "original": "/saas/bills/finalize_bill",
    "name": "INVOICES.FINALIZE_BILL"
  },
  {
    "group": "SF",
    "masked": "30b907377133",
    "method": "",
    "original": "/payments",
    "name": "PAYMENTS.GET_ALL"
  },
  {
    "group": "SF",
    "masked": "5a84baec25aa",
    "method": "",
    "original": "/payments/:id",
    "name": "PAYMENTS.GET_BY_ID"
  },
  {
    "group": "SF",
    "masked": "868e5468571f",
    "method": "",
    "original": "/payments/add",
    "name": "PAYMENTS.CREATE"
  },
  {
    "group": "SF",
    "masked": "85921db16ab7",
    "method": "",
    "original": "/payments/verify",
    "name": "PAYMENTS.VERIFY"
  },
  {
    "group": "SF",
    "masked": "b5f6e004645e",
    "method": "",
    "original": "/saas/fetch-saas-clients",
    "name": "BRANDS.GET_ALL"
  },
  {
    "group": "SF",
    "masked": "111d06b14f84",
    "method": "",
    "original": "/saas/fetch-saas-clients/:id",
    "name": "BRANDS.GET_BY_ID"
  },
  {
    "group": "SF",
    "masked": "bf5d40591b19",
    "method": "",
    "original": "/brands/register",
    "name": "BRANDS.CREATE"
  },
  {
    "group": "SF",
    "masked": "ab4c7c72f871",
    "method": "",
    "original": "/brands/update/:id",
    "name": "BRANDS.UPDATE"
  },
  {
    "group": "SF",
    "masked": "bb6f7bccaff6",
    "method": "",
    "original": "/saas/fetch-saas-rate-card",
    "name": "BRANDS.FETCH_RATE_CARD"
  },
  {
    "group": "SF",
    "masked": "51a5fddd67ed",
    "method": "",
    "original": "/saas/save-saas-rate-card",
    "name": "BRANDS.SAVE_RATE_CARD"
  },
  {
    "group": "SF",
    "masked": "cd8942d2a716",
    "method": "",
    "original": "/saas/fetch-clients-details",
    "name": "BRANDS.FETCH_CLIENT_DETAILS"
  },
  {
    "group": "SF",
    "masked": "d639c4e16be0",
    "method": "",
    "original": "/saas/set-go-live-date",
    "name": "BRANDS.SET_GO_LIVE_DATE"
  },
  {
    "group": "SF",
    "masked": "244e2975955a",
    "method": "",
    "original": "/saas/add-advance-payment",
    "name": "BRANDS.ADD_ADVANCE_PAYMENT"
  },
  {
    "group": "SF",
    "masked": "28436eb8045f",
    "method": "",
    "original": "/saas/client-transactions",
    "name": "BRANDS.GET_CLIENT_TRANSACTIONS"
  },
  {
    "group": "SF",
    "masked": "6fd09bfa73df",
    "method": "",
    "original": "/saas/upload-agreement",
    "name": "BRANDS.UPLOAD_AGREEMENT"
  },
  {
    "group": "SF",
    "masked": "b5874783d82d",
    "method": "",
    "original": "/settings/billing",
    "name": "SETTINGS.GET_BILLING"
  },
  {
    "group": "SF",
    "masked": "7c33b41099c7",
    "method": "",
    "original": "/settings/billing/update",
    "name": "SETTINGS.UPDATE_BILLING"
  },
  {
    "group": "SF",
    "masked": "c081db59eca3",
    "method": "",
    "original": "/settings/general",
    "name": "SETTINGS.GET_GENERAL"
  },
  {
    "group": "SF",
    "masked": "ec1f559de14e",
    "method": "",
    "original": "/masters/brands",
    "name": "MASTERS.BRAND_LIST"
  },
  {
    "group": "SF",
    "masked": "1011d1eca3fa",
    "method": "",
    "original": "/masters/billing-cycles",
    "name": "MASTERS.BILLING_CYCLES"
  },
  {
    "group": "SF",
    "masked": "6c6615d5ef97",
    "method": "",
    "original": "/masters/payment-modes",
    "name": "MASTERS.PAYMENT_MODES"
  },
  {
    "group": "SF",
    "masked": "63862b7c8bb2",
    "method": "",
    "original": "/masters/components",
    "name": "MASTERS.COMPONENTS"
  },
  {
    "group": "SF",
    "masked": "9e0fcde89af0",
    "method": "",
    "original": "/b2b/master-brands",
    "name": "MASTERS.B2B_BRAND_LIST"
  },
  {
    "group": "SF",
    "masked": "ab8eefb06e2a",
    "method": "",
    "original": "/b2b/master-transporters",
    "name": "MASTERS.B2B_TRANSPORTER_LIST"
  },
  {
    "group": "SF",
    "masked": "f96d52a356b8",
    "method": "",
    "original": "/roles/permissions-registry",
    "name": "MASTERS.PERMISSIONS_REGISTRY"
  },
  {
    "group": "SF",
    "masked": "d26e7ece240b",
    "method": "",
    "original": "/roles/list",
    "name": "ROLES.LIST"
  },
  {
    "group": "SF",
    "masked": "29c4145e9db2",
    "method": "",
    "original": "/roles/get_role_by_id",
    "name": "ROLES.GET_BY_ID"
  },
  {
    "group": "SF",
    "masked": "c3f7313349d4",
    "method": "",
    "original": "/roles/create_role",
    "name": "ROLES.CREATE"
  },
  {
    "group": "SF",
    "masked": "8a0f490199f9",
    "method": "",
    "original": "/roles/update_role",
    "name": "ROLES.UPDATE"
  },
  {
    "group": "SF",
    "masked": "0e3af4553995",
    "method": "",
    "original": "/roles/duplicate_role",
    "name": "ROLES.DUPLICATE"
  },
  {
    "group": "SF",
    "masked": "6449dbfd6695",
    "method": "",
    "original": "/roles/delete_role",
    "name": "ROLES.DELETE"
  },
  {
    "group": "SF",
    "masked": "520726e0bdc1",
    "method": "",
    "original": "/users-management/list",
    "name": "USERS.LIST"
  },
  {
    "group": "SF",
    "masked": "96de3e0980f6",
    "method": "",
    "original": "/users-management/active_deactivate_user",
    "name": "USERS.TOGGLE_STATUS"
  },
  {
    "group": "SF",
    "masked": "112796d39c20",
    "method": "",
    "original": "/admin/enable-2fa",
    "name": "USERS.TOGGLE_2FA"
  },
  {
    "group": "SF",
    "masked": "f30ae5c5d77c",
    "method": "",
    "original": "/users-management/create_user",
    "name": "USERS.CREATE"
  },
  {
    "group": "SF",
    "masked": "1accd2d21e0f",
    "method": "",
    "original": "/users-management/get_user_by_id",
    "name": "USERS.GET_BY_ID"
  },
  {
    "group": "SF",
    "masked": "988c76f17dd6",
    "method": "",
    "original": "/users-management/update_user",
    "name": "USERS.UPDATE"
  },
  {
    "group": "SF",
    "masked": "7a471bcf24f8",
    "method": "",
    "original": "/saas/saas-pending-bill-data",
    "name": "BILLING.GET_PENDING"
  },
  {
    "group": "SF",
    "masked": "dbb96b6b6e69",
    "method": "",
    "original": "/saas/provision-bills",
    "name": "BILLING.GET_PROVISION"
  },
  {
    "group": "SF",
    "masked": "e240d7d04266",
    "method": "",
    "original": "/saas/provision-bills-export",
    "name": "BILLING.DOWNLOAD_PROVISION"
  },
  {
    "group": "SF",
    "masked": "65cc337bc838",
    "method": "",
    "original": "/saas/generate-bill",
    "name": "BILLING.GENERATE,BILLING.GENERATE_SAAS_BILLS"
  },
  {
    "group": "SF",
    "masked": "c55f58188148",
    "method": "",
    "original": "/saas/download-for-verification",
    "name": "BILLING.DOWNLOAD_FOR_VERIFICATION"
  },
  {
    "group": "SF",
    "masked": "688f3a8bdbb7",
    "method": "",
    "original": "/reports_logs",
    "name": "BILLING.GET_LOGS,LASTMILE.REPORTS_LOGS,LASTMILE.COD_EXPORT_LOGS,LASTMILE.COD_IMPORT_LOGS,LASTMILE.COD_PAYABLE_IMPORT_LOGS,REPORTS.LOGS,LASTMILE_BILLING.GET_BILLING_LOGS,LASTMILE_BILLING.GET_INVOICE_LOGS,LASTMILE_BILLING.GET_WEIGHT_LOGS,LASTMILE_BILLING.GET_COURIER_BILLED_WEIGHT_LOGS"
  },
  {
    "group": "SF",
    "masked": "676769dc5e08",
    "method": "",
    "original": "/b2b/invoices",
    "name": "BILLING.GET_B2B_PENDING"
  },
  {
    "group": "SF",
    "masked": "81fc5c9f4170",
    "method": "",
    "original": "/b2b/invoice/:id",
    "name": "BILLING.GET_B2B_INVOICE_DETAILS"
  },
  {
    "group": "SF",
    "masked": "c512cff0f04c",
    "method": "",
    "original": "/b2b/invoice-verify/:id",
    "name": "BILLING.VERIFY_B2B_INVOICE"
  },
  {
    "group": "SF",
    "masked": "8855c5aafcac",
    "method": "",
    "original": "/processor/product-category-master-upload",
    "name": "LASTMILE.PRODUCT_CATEGORY_UPLOAD"
  },
  {
    "group": "SF",
    "masked": "aba8da93de56",
    "method": "",
    "original": "/processor/client-weight-range-upload",
    "name": "LASTMILE.CLIENT_WEIGHT_RANGE_UPLOAD"
  },
  {
    "group": "SF",
    "masked": "caa7f6059e6f",
    "method": "",
    "original": "/processor/final-verified-weight-upload",
    "name": "LASTMILE.FINAL_VERIFIED_WEIGHT_UPLOAD"
  },
  {
    "group": "SF",
    "masked": "cf5ebc380de7",
    "method": "",
    "original": "/processor/pending-bills-weight-report",
    "name": "LASTMILE.PENDING_BILLS_WEIGHT_REPORT"
  },
  {
    "group": "SF",
    "masked": "12fbbd2a1941",
    "method": "",
    "original": "/processor/weight-comparison-report",
    "name": "LASTMILE.WEIGHT_COMPARISON_REPORT"
  },
  {
    "group": "SF",
    "masked": "fca239518222",
    "method": "",
    "original": "/import/upload-credit-debit-note",
    "name": "LASTMILE.NOTE_UPLOAD"
  },
  {
    "group": "SF",
    "masked": "ed6b53d12c2f",
    "method": "",
    "original": "/import/download-credit-debit-note-data",
    "name": "LASTMILE.DOWNLOAD_REPORT"
  },
  {
    "group": "SF",
    "masked": "e9eb83c25ec7",
    "method": "",
    "original": "/cod-collectable/order-details",
    "name": "LASTMILE.TRACK_SHIPMENT,LASTMILE.DOWNLOAD_SEARCH"
  },
  {
    "group": "SF",
    "masked": "c2ccb5581e6f",
    "method": "",
    "original": "/cod/cod-collectable",
    "name": "LASTMILE.COD_DASHBOARD"
  },
  {
    "group": "SF",
    "masked": "14b7eea82213",
    "method": "",
    "original": "/cod/sync-cod-data/collectable",
    "name": "LASTMILE.COD_SYNC"
  },
  {
    "group": "SF",
    "masked": "809da73bc004",
    "method": "",
    "original": "/collected-cod-data-report",
    "name": "LASTMILE.COD_DOWNLOAD_REPORT"
  },
  {
    "group": "SF",
    "masked": "2ab5b06b2689",
    "method": "",
    "original": "/overall-cod-collected-report",
    "name": "LASTMILE.COD_DOWNLOAD_TOTAL_REPORT"
  },
  {
    "group": "SF",
    "masked": "b36390289cec",
    "method": "",
    "original": "/import/import_pending",
    "name": "LASTMILE.COD_UPLOAD,LASTMILE.COD_PAYABLE_UPLOAD_TO_BE_PAID,LASTMILE.COD_PAYABLE_UPLOAD_BULK"
  },
  {
    "group": "SF",
    "masked": "c91f2b4c38cd",
    "method": "",
    "original": "/cod-collectable/paid-history",
    "name": "LASTMILE.COD_HISTORY"
  },
  {
    "group": "SF",
    "masked": "e9c99ddb919d",
    "method": "",
    "original": "/cod-collectable/export-paid-date",
    "name": "LASTMILE.COD_DOWNLOAD_HISTORY"
  },
  {
    "group": "SF",
    "masked": "fdf46742b2e5",
    "method": "",
    "original": "/client/courier-master",
    "name": "LASTMILE.COURIER_MASTER"
  },
  {
    "group": "SF",
    "masked": "ccd89eb477c2",
    "method": "",
    "original": "/cod-collectable/bank-ref-no",
    "name": "LASTMILE.COD_SEARCH_POST"
  },
  {
    "group": "SF",
    "masked": "893a81df7af9",
    "method": "",
    "original": "/cod-collectable/export-bank-refno",
    "name": "LASTMILE.COD_SEARCH_DOWNLOAD"
  },
  {
    "group": "SF",
    "masked": "dd920a4632bc",
    "method": "",
    "original": "/cod/calculate_cod_cash_data",
    "name": "LASTMILE.COD_PAYABLE_DATA"
  },
  {
    "group": "SF",
    "masked": "46b51d2fe4c7",
    "method": "",
    "original": "/cod/sync-cod-data/payable",
    "name": "LASTMILE.COD_PAYABLE_SYNC"
  },
  {
    "group": "SF",
    "masked": "e21800b21bd7",
    "method": "",
    "original": "/cod_downloads",
    "name": "LASTMILE.COD_PAYABLE_DOWNLOAD"
  },
  {
    "group": "SF",
    "masked": "b0b7c39845b7",
    "method": "",
    "original": "/cod/cod-adjustment",
    "name": "LASTMILE.COD_PAYABLE_ADJUSTMENT"
  },
  {
    "group": "SF",
    "masked": "ca584dc6d3a1",
    "method": "",
    "original": "/cod/paid-history",
    "name": "LASTMILE.COD_PAYABLE_PAID_HISTORY"
  },
  {
    "group": "SF",
    "masked": "89e2b6a0b956",
    "method": "",
    "original": "/cod/export-paid-date",
    "name": "LASTMILE.COD_PAYABLE_EXPORT_PAID_DATE"
  },
  {
    "group": "SF",
    "masked": "465fe49b4cce",
    "method": "",
    "original": "/client/non-performance-clients",
    "name": "LASTMILE.COD_PAYABLE_NON_ACTIVE_CLIENTS"
  },
  {
    "group": "SF",
    "masked": "f33664113c40",
    "method": "",
    "original": "/client/active-non-performance-client",
    "name": "LASTMILE.COD_PAYABLE_ACTIVATE_CLIENT"
  },
  {
    "group": "SF",
    "masked": "ea70e522458d",
    "method": "",
    "original": "/get-paid-unpaid-data",
    "name": "LASTMILE.COD_PAYABLE_GET_PAID_UNPAID_DATA"
  },
  {
    "group": "SF",
    "masked": "d58b5b7239b8",
    "method": "",
    "original": "/import/update-cod-paid-data",
    "name": "LASTMILE.COD_PAYABLE_UPLOAD_UPDATE_PAID"
  },
  {
    "group": "SF",
    "masked": "5ba12d3a4407",
    "method": "",
    "original": "/client/clients",
    "name": "LASTMILE.COD_PAYABLE_CLIENTS"
  },
  {
    "group": "SF",
    "masked": "6711a4b18ab6",
    "method": "",
    "original": "/data_by_bank_refno",
    "name": "LASTMILE.COD_PAYABLE_SEARCH_BY_BANK_REF"
  },
  {
    "group": "SF",
    "masked": "7bbe719977bb",
    "method": "",
    "original": "/client_data",
    "name": "LASTMILE.COD_PAYABLE_SEARCH_BY_CLIENT_DATE"
  },
  {
    "group": "SF",
    "masked": "c15ebfc10aca",
    "method": "",
    "original": "/client/upload-lastmile-agreement",
    "name": "LASTMILE.UPLOAD_AGREEMENT"
  },
  {
    "group": "SF",
    "masked": "966438c7d45d",
    "method": "",
    "original": "/report/metadata",
    "name": "REPORTS.METADATA"
  },
  {
    "group": "SF",
    "masked": "dc6e40222e72",
    "method": "",
    "original": "/report/instalogix-clients",
    "name": "REPORTS.CLIENTS"
  },
  {
    "group": "SF",
    "masked": "8a4aab32afe8",
    "method": "",
    "original": "/report/clients-with-negative-balance",
    "name": "REPORTS.NEGATIVE_BALANCE"
  },
  {
    "group": "SF",
    "masked": "dd72b6e847da",
    "method": "",
    "original": "/report/monthly-reports",
    "name": "REPORTS.MONTHLY"
  },
  {
    "group": "SF",
    "masked": "a9ef22ba0440",
    "method": "",
    "original": "/report/open-shipment-report",
    "name": "REPORTS.OPEN_SHIPMENT"
  },
  {
    "group": "SF",
    "masked": "ec00d599f4e4",
    "method": "",
    "original": "/billing/bill-data",
    "name": "LASTMILE_BILLING.GET_BILLS"
  },
  {
    "group": "SF",
    "masked": "f35eeb046f1c",
    "method": "",
    "original": "/billing/bills/upload-updated-bills",
    "name": "LASTMILE_BILLING.UPLOAD_MANUAL_BILL"
  },
  {
    "group": "SF",
    "masked": "a51c2d81bc36",
    "method": "",
    "original": "/report/rate-card-missing",
    "name": "LASTMILE_BILLING.MISSING_RATE_CARD"
  },
  {
    "group": "SF",
    "masked": "d7910e508d56",
    "method": "",
    "original": "/report/export-missing-actual-weight",
    "name": "LASTMILE_BILLING.MISSING_ACTUAL_WEIGHT"
  },
  {
    "group": "SF",
    "masked": "32f024903e39",
    "method": "",
    "original": "/report/export-missing-billing-data",
    "name": "LASTMILE_BILLING.MISSING_BILLING_DATA"
  },
  {
    "group": "SF",
    "masked": "674224070f9a",
    "method": "",
    "original": "/report/export-missing-billing-condition",
    "name": "LASTMILE_BILLING.MISSING_BILLING_CONDITION"
  },
  {
    "group": "SF",
    "masked": "2b8144f94fb1",
    "method": "",
    "original": "/billing/bill-verify",
    "name": "LASTMILE_BILLING.VERIFY_BILLS"
  },
  {
    "group": "SF",
    "masked": "f0560ef70740",
    "method": "",
    "original": "/bill_export",
    "name": "LASTMILE_BILLING.EXPORT_BILL,LASTMILE_BILLING.EXPORT_VERIFIED_BILL,LASTMILE_BILLING.EXPORT_GENERATED_BILL,LASTMILE_BILLING.EXPORT_FINALIZED_BILL,LASTMILE_BILLING.EXPORT_CLIENT_INVOICE"
  },
  {
    "group": "SF",
    "masked": "0861556052e2",
    "method": "",
    "original": "/client-billing-report",
    "name": "LASTMILE_BILLING.BULK_EXPORT_BILL"
  },
  {
    "group": "SF",
    "masked": "f39f40e17eba",
    "method": "",
    "original": "/billing/bills/unbilled-transactions",
    "name": "LASTMILE_BILLING.GET_UNBILLED"
  },
  {
    "group": "SF",
    "masked": "8e8f7c74a607",
    "method": "",
    "original": "/billing/bills/export-unbilled-transactions",
    "name": "LASTMILE_BILLING.EXPORT_UNBILLED"
  },
  {
    "group": "SF",
    "masked": "2cb54abf1668",
    "method": "",
    "original": "/billing/initiate",
    "name": "LASTMILE_BILLING.GET_INITIATED_BILLS"
  },
  {
    "group": "SF",
    "masked": "0c1c70d9cc58",
    "method": "",
    "original": "/billing/generate",
    "name": "LASTMILE_BILLING.GENERATE_BILLS,LASTMILE_BILLING.GET_GENERATED_BILLS"
  },
  {
    "group": "SF",
    "masked": "04718a5ceef8",
    "method": "",
    "original": "/billing/bills/get-bills-for-upload",
    "name": "LASTMILE_BILLING.GET_UPLOAD_BILLS"
  },
  {
    "group": "SF",
    "masked": "4a4d2ce632ae",
    "method": "",
    "original": "/billing/finalize",
    "name": "LASTMILE_BILLING.FINALIZE_BILLS,LASTMILE_BILLING.GET_FINALIZED_BILLS"
  },
  {
    "group": "SF",
    "masked": "099c6442ee0d",
    "method": "",
    "original": "/processor/weight_update",
    "name": "LASTMILE_BILLING.UPLOAD_WEIGHT"
  },
  {
    "group": "SF",
    "masked": "caddb00207a2",
    "method": "",
    "original": "/processor/weight_update_bulk",
    "name": "LASTMILE_BILLING.UPLOAD_WEIGHT_BULK"
  },
  {
    "group": "SF",
    "masked": "f9abf1ffbe3d",
    "method": "",
    "original": "/billing/generated/clients-bills",
    "name": "LASTMILE_BILLING.SEARCH_CLIENT_INVOICES"
  },
  {
    "group": "SF",
    "masked": "91a654553b3a",
    "method": "",
    "original": "/billing/bills/upload-pending-bills",
    "name": "LASTMILE_BILLING.UPLOAD_INVOICE_FILE"
  },
  {
    "group": "SF",
    "masked": "67f050f24e4a",
    "method": "",
    "original": "/billing/generate-bill-no",
    "name": "LASTMILE_BILLING.GENERATE_BILL_NO"
  },
  {
    "group": "SF",
    "masked": "261f61ed7ac1",
    "method": "",
    "original": "/processor/courier-billed-weight-couriers",
    "name": "LASTMILE_BILLING.COURIER_LIST"
  },
  {
    "group": "SF",
    "masked": "ef42751a3b17",
    "method": "",
    "original": "/processor/courier-billed-weight-upload",
    "name": "LASTMILE_BILLING.COURIER_BILLED_WEIGHT_UPLOAD"
  },
  {
    "group": "BTP",
    "masked": "/api/config",
    "method": "POST",
    "original": "/config"
  },
  {
    "group": "BTP",
    "masked": "/api/fetch",
    "method": "POST",
    "original": "/shipments"
  },
  {
    "group": "BTP",
    "masked": "/api/fetch-details",
    "method": "GET",
    "original": "/tracking/exchange/shipment (optional ?order_id=)"
  },
  {
    "group": "BTP",
    "masked": "/api/fetch-pincode",
    "method": "GET",
    "original": "/get_city_state?pincode={pincode}"
  },
  {
    "group": "BTP",
    "masked": "/api/fetch-skus",
    "method": "GET",
    "original": "tracking/sku (params: product_id, sku, variant)"
  },
  {
    "group": "BTP",
    "masked": "/api/verify",
    "method": "POST",
    "original": "get_domain"
  },
  {
    "group": "BTP",
    "masked": "/api/validate-token",
    "method": "GET",
    "original": "tracking/temp_token/validate (params: token, origin, referer)"
  },
  {
    "group": "BTP",
    "masked": "/api/gen-otp",
    "method": "POST",
    "original": "generate-otp"
  },
  {
    "group": "BTP",
    "masked": "/api/ver-otp",
    "method": "POST",
    "original": "verify-otp"
  },
  {
    "group": "BTP",
    "masked": "/api/orders",
    "method": "POST",
    "original": "verify/shopify-order"
  },
  {
    "group": "BTP",
    "masked": "/api/products",
    "method": "POST",
    "original": "products"
  },
  {
    "group": "BTP",
    "masked": "/api/sku-details",
    "method": "POST",
    "original": "fetch-sku-exchange-data"
  },
  {
    "group": "BTP",
    "masked": "/api/get-notes",
    "method": "POST",
    "original": "get-notes"
  },
  {
    "group": "BTP",
    "masked": "/api/cancel",
    "method": "POST",
    "original": "customer-rto (params: ndrtype=rto)"
  },
  {
    "group": "BTP",
    "masked": "/api/reattempt",
    "method": "POST",
    "original": "customer-reattempt"
  },
  {
    "group": "BTP",
    "masked": "/api/submit-query",
    "method": "POST",
    "original": "contact-us"
  },
  {
    "group": "BTP",
    "masked": "/api/submit-feedback",
    "method": "POST",
    "original": "feedback"
  },
  {
    "group": "BTP",
    "masked": "/api/calculate-refund",
    "method": "POST",
    "original": "refund_calculation"
  },
  {
    "group": "BTP",
    "masked": "/api/calculate-refund-shopify",
    "method": "POST",
    "original": "plugin-refund_calculation"
  },
  {
    "group": "BTP",
    "masked": "/api/create-btp-order",
    "method": "POST",
    "original": "create-return-exchange (FormData: body + images)"
  },
  {
    "group": "BTP",
    "masked": "/api/create/return-exchange",
    "method": "POST",
    "original": "create/return-exchange (FormData: req_body + images)"
  },
  {
    "group": "BTP",
    "masked": "/api/payment-gateway",
    "method": "POST",
    "original": "payment_gateway_order"
  },
  {
    "group": "BTP",
    "masked": "/api/razorpay-payment-status",
    "method": "POST",
    "original": "razorpay_payment_status"
  },
  {
    "group": "BTP",
    "masked": "/api/verify-captcha",
    "method": "POST",
    "original": "https://www.google.com/recaptcha/api/siteverify (Google reCAPTCHA; not backend)"
  },
  {
    "group": "BTP",
    "masked": "/api/log-api-call",
    "method": "POST",
    "original": "Internal only – writes to logs/api-logs.txt; no external API call"
  }
];
