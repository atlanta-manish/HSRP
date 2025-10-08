import { createRouter, createWebHistory } from "vue-router";
import Home from "../frontend/Home.vue";
import About from "../frontend/About.vue";
import Contact from "../frontend/Contact.vue";
import Reschedule from "../frontend/Reschedule.vue";
import TrackOrder from "@/frontend/TrackOrder.vue";
import CancelOrder from "@/frontend/CancelOrder.vue";
import HomeInstallationAvailablity from "@/frontend/HomeInstallationAvailablity.vue";
import BookHsrp from "@/frontend/BookHsrp.vue";
import Faq from "@/frontend/Faq.vue";
import Login from "@/auth/Login.vue";
import ForgotPassword from "@/auth/ForgotPassword.vue";

// admin routes
import AdminOverdraft from "@/backend/admin/AdminOverdraft.vue";
import AdminDashboard from "@/backend/admin/AdminDashboard.vue";
import Registration from "@/backend/admin/Registration.vue";
import Members from "@/backend/admin/Members.vue";
import Orders from "@/backend/admin/Orders.vue";
import AdminPricing from "@/backend/admin/AdminPricing.vue";
import Reports from "@/backend/admin/Reports.vue";
import DailyOrders from "@/backend/admin/DailyOrders.vue";
import ZoneManagement from "@/backend/admin/ZoneManagement.vue";
import AdminCommission from "@/backend/admin/AdminCommission.vue";
import CommissionsReport from "@/backend/admin/CommissionsReport.vue";
import CommissionLogs from "@/backend/admin/CommissionLogs.vue";

//dealer

import DealerDashboard from "@/backend/dealer/DealerDashboard.vue";
import DealerSettings from "@/backend/dealer/DealerSettings.vue";
import DealerWallet from "@/backend/dealer/DealerWallet.vue";
import DealerReports from "@/backend/dealer/DealerReports.vue";
import DealerDailyOrders from "@/backend/dealer/DealerDailyOrders.vue";
import DealerReceiveMultiple from "@/backend/dealer/DealerReceiveMultiple.vue";
import UploadOrders from "@/backend/dealer/UploadOrders.vue";
import DealerRegistration from "@/backend/dealer/DealerRegistration.vue";
import DealerOrders from "@/backend/dealer/DealerOrders.vue";
import DealerUnverified from "@/backend/dealer/DealerUnverified.vue";
import DealerInventory from "@/backend/dealer/DealerInventory.vue";
import Settings from "@/backend/admin/Settings.vue";
import OrderReschedule from "@/backend/dealer/OrderReschedule.vue";

//fitment operator
import FitmentOperators from "@/backend/dealer/FitmentOperators.vue";
import OemFitmentOperators from "@/backend/oem/FitmentOperators.vue";
import OperatorDashboard from "@/backend/operator/OperatorDashboard.vue";
import OperatorRegistration from "@/backend/operator/OperatorRegistration.vue";
import OperatorOrders from "@/backend/operator/OperatorOrders.vue";
import OperatorUnverified from "@/backend/operator/OperatorUnverified.vue";

//printer
import PrinterDashboard from "@/backend/printer/PrinterDashboard.vue";
import PrinterRegistration from "@/backend/printer/PrinterRegistration.vue";
import PrinterUnverified from "@/backend/printer/PrinterUnverified.vue";
import PrinterOrders from "@/backend/printer/PrinterOrders.vue";
import PrinterStocks from "@/backend/printer/PrinterStocks.vue";
import PrinterMapOrders from "@/backend/printer/PrinterMapOrders.vue";
import PrinterReports from "@/backend/printer/PrinterReports.vue";
import PrinterPlates from "@/backend/printer/PrinterPlates.vue";

//factory

import FactoryDashboard from "@/backend/factory/FactoryDashboard.vue";
import FactoryUnverified from "@/backend/factory/FactoryUnverified.vue";
import FactoryOrders from "@/backend/factory/FactoryOrders.vue";
import FactoryInventory from "@/backend/factory/FactoryInventory.vue";
import PlateSku from "@/components/inventory/PlateSku.vue";
import FactoryReports from "@/backend/factory/FactoryReports.vue";
import PrinterInventory from "@/backend/factory/PrinterInventory.vue";

//support
import SupportDashboard from "@/backend/support/SupportDashboard.vue";
import SupportUser from "@/backend/support/SupportUser.vue";
import SupportTickets from "@/backend/support/SupportTickets.vue";

//common
import RaiseTicket from "@/components/common/RaiseTicket.vue";
import Profile from "@/components/common/Profile.vue";
import PrinterDispatchReport from "@/components/common/PrinterDispatchReport.vue";

//frontend
import ReprintReceipt from "@/frontend/ReprintReceipt.vue";
import UserNotifications from "@/components/common/UserNotifications.vue";
import RefundPolicy from "@/frontend/RefundPolicy.vue";
import SecureTransaction from "@/frontend/SecureTransaction.vue";
import Terms from "@/frontend/Terms.vue";
import ContinueOrder from "@/frontend/ContinueOrder.vue";
import ChangePassword from "@/backend/ChangePassword.vue";
import Notifications from "@/frontend/Notifications.vue";

//reports
import DynamicStockReport from "@/backend/admin/DynamicStockReport.vue";
import PriceChangeLogs from "@/backend/admin/PriceChangeLogs.vue";
import PlateTransactions from "@/backend/admin/PlateTransactions.vue";

//account
import AccountDashboard from "@/backend/account/AccountDashboard.vue";
import AccountUnverified from "@/backend/account/AccountUnverified.vue";
import AccountRegistration from "@/backend/account/AccountRegistration.vue";
import AccountPayment from "@/backend/account/AccountPayment.vue";
import Refunds from "@/backend/account/Refunds.vue";

//oem
import OemUnverified from "@/backend/oem/OemDashboard.vue";
import OemRegistration from "@/backend/oem/OemRegistration.vue";
import OemDashboard from "@/backend/oem/OemDashboard.vue";
import OemReports from "@/backend/oem/OemReports.vue";

//
/////////////////////////////////////////
const routes = [
  { path: "/", name: "Home", component: Home },
  { path: "/contact", name: "Contact", component: Contact },
  { path: "/reschedule", name: "Reschedule", component: Reschedule },
  { path: "/track-order", name: "TrackOrder", component: TrackOrder },
  { path: "/cancel-order", name: "CancelOrder", component: CancelOrder },
  {
    path: "/home-installation-availablity",
    name: "HomeInstallationAvailablity",
    component: HomeInstallationAvailablity,
  },
  { path: "/book-hsrp", name: "BookHsrp", component: BookHsrp },
  { path: "/faq", name: "Faq", component: Faq },
  { path: "/login", name: "Login", component: Login },

  //admin routes
  {
    path: "/admin/overdraft",
    name: "AdminOverdraft",
    component: AdminOverdraft,
  },
  {
    path: "/admin/dashboard",
    name: "AdminDashboard",
    component: AdminDashboard,
  },
  // {
  //   path: "/admin/price-change-logs",
  //   name: "PriceChangeLogs",
  //   component: PriceChangeLogs,
  //   meta: { requiresAuth: true, role: "admin" },
  // },
  {
    path: "/admin/plate-transactions",
    name: "PlateTransactions",
    component: PlateTransactions,
    meta: { requiresAuth: true, role: "admin" },
  },
  { path: "/admin/reports", name: "Reports", component: Reports },
  { path: "/admin/settings", name: "Settings", component: Settings },
  {
    path: "/admin/dynamic-stock-report",
    name: "DynamicStockReport",
    component: DynamicStockReport,
  },
  {
    path: "/admin/commissions-report",
    name: "CommissionsReport",
    component: CommissionsReport,
  },
  {
    path: "/admin/commission-logs",
    name: "CommissionLogs",
    component: CommissionLogs,
  },
  {
    path: "/admin/registration",
    name: "Registration",
    component: Registration,
  },
  { path: "/admin/members", name: "Members", component: Members },
  { path: "/admin/orders", name: "Orders", component: Orders },
  { path: "/admin/pricing", name: "AdminPricing", component: AdminPricing },
  { path: "/admin/daily-orders", name: "DailyOrders", component: DailyOrders },
  {
    path: "/admin/zone-management",
    name: "ZoneManagement",
    component: ZoneManagement,
  },
  {
    path: "/admin/commission",
    name: "AdminCommission",
    component: AdminCommission,
  },

  {
    path: "/operator/dashboard",
    name: "OperatorDashboard",
    component: OperatorDashboard,
  },

  //dealer routes
  {
    path: "/dealer/dashboard",
    name: "DealerDashboard",
    component: DealerDashboard,
  },
  { path: "/dealer/wallet", name: "DealerWallet", component: DealerWallet },
  {
    path: "/dealer/upload-orders",
    name: "UploadOrders",
    component: UploadOrders,
  },
  {
    path: "/dealer/receive-multiple",
    name: "DealerReceiveMultiple",
    component: DealerReceiveMultiple,
  },
  { path: "/dealer/orders", name: "DealerOrders", component: DealerOrders },
  {
    path: "/dealer/orders/reschedule",
    name: "OrderReschedule",
    component: OrderReschedule,
  },

  {
    path: "/dealer/dealer-registration",
    name: "DealerRegistration",
    component: DealerRegistration,
  },
  {
    path: "/dealer/dealer-unverified",
    name: "DealerUnverified",
    component: DealerUnverified,
  },
  {
    path: "/dealer/fitment-operators",
    name: "FitmentOperators",
    component: FitmentOperators,
  },
  { path: "/dealer/inventory", name: "inventory", component: DealerInventory },
  { path: "/dealer/settings", name: "settings", component: DealerSettings },
  {
    path: "/dealer/reports",
    name: "dealer-reports",
    component: DealerReports,
  },
  {
    path: "/dealer/reports/daily-orders",
    name: "dealer-daily-orders-report",
    component: DealerDailyOrders,
  },

  //// support routes
  { path: "/support/user", name: "SupportUser", component: SupportUser },
  {
    path: "/support/tickets",
    name: "SupportTickets",
    component: SupportTickets,
  },
  {
    path: "/support/dashboard",
    name: "SupportDashboard",
    component: SupportDashboard,
  },

  ////operator routes
  {
    path: "/operator/orders",
    name: "OperatorOrders",
    component: OperatorOrders,
  },

  {
    path: "/operator/registration",
    name: "OperatorRegistration",
    component: OperatorRegistration,
  },
  {
    path: "/operator/unverified",
    name: "OperatorUnverified",
    component: OperatorUnverified,
  },

  ////printer routes
  {
    path: "/printer/dashboard",
    name: "printerDashboard",
    component: PrinterDashboard,
  },
  {
    path: "/printer/map-orders",
    name: "printerMapOrders",
    component: PrinterMapOrders,
  },
  {
    path: "/printer/reports",
    name: "printerReports",
    component: PrinterReports,
  },
  {
    path: "/printer-dispatch-report",
    name: "printerDispatchReport",
    component: PrinterDispatchReport,
  },
  {
    path: "/printer/plates",
    name: "printerPlates",
    component: PrinterPlates,
  },
  { path: "/printer/orders", name: "printerOrders", component: PrinterOrders },
  {
    path: "/printer/registration",
    name: "printerRegistration",
    component: PrinterRegistration,
  },
  {
    path: "/printer/unverified",
    name: "printerUnverified",
    component: PrinterUnverified,
  },
  {
    path: "/printer/printer-stocks",
    name: "printerStocks",
    component: PrinterStocks,
  },

  //factory

  {
    path: "/factory/reports",
    name: "factory-reports",
    component: FactoryReports,
  },
  {
    path: "/factory/dashboard",
    name: "factoryDashboard",
    component: FactoryDashboard,
  },
  { path: "/factory/orders", name: "factoryOrders", component: FactoryOrders },
  {
    path: "/factory/unverified",
    name: "factoryUnverified",
    component: FactoryUnverified,
  },
  {
    path: "/printer-inventory",
    name: "printerInventory",
    component: PrinterInventory,
  },
  {
    path: "/factory/inventory",
    name: "FactoryInventory",
    component: FactoryInventory,
  },

  { path: "/factory/plate-sku", name: "PlateSku", component: PlateSku },

  {
    path: "/operator/dashboard",
    name: "OperatorDashboard",
    component: OperatorDashboard,
  },
  //account
  {
    path: "/account/dashboard",
    name: "AccountDashboard",
    component: AccountDashboard,
  },
  {
    path: "/account/payment",
    name: "AccountPayment",
    component: AccountPayment,
  },
  {
    path: "/account/account-unverified",
    name: "AccountUnverified",
    component: AccountUnverified,
  },

  {
    path: "/account/account-registration",
    name: "AccountRegistration",
    component: AccountRegistration,
  },
  {
    path: "/account/refunds",
    name: "Refunds",
    component: Refunds,
    meta: { requiresAuth: true, role: "account" }
  },

  //
  //oem
  {
    path: "/oem/dashboard",
    name: "OemDashboard",
    component: OemDashboard,
    meta: { requiresAuth: true, role: "oem" },
  },
  {
    path: "/oem/fitment-operators",
    name: "OemFitmentOperators",
    component: OemFitmentOperators,
    meta: { requiresAuth: true, role: "oem" },
  },

  {
    path: "/oem/oem-unverified",
    name: "OemUnverified",
    component: OemUnverified,
  },

  {
    path: "/oem/oem-registration",
    name: "OemRegistration",
    component: OemRegistration,
  },
  {
    path: "/oem/reports",
    name: "OemReports",
    component: OemReports,
    meta: { requiresAuth: true, role: "oem" },
  },

  //

  //common
  { path: "/raise-ticket", name: "RaiseTicket", component: RaiseTicket },

  {
    path: "/profile",
    name: "Profile",
    component: Profile,
  },
  //reports
  {
    path: "/admin/rate-change-logs",
    name: "PriceChangeLogs",
    component: PriceChangeLogs,
  },
  {
    path: "/forgot-password",
    name: "ForgotPassword",
    component: ForgotPassword,
  },
  {
    path: "/change-password",
    name: "ChangePassword",
  },

  //frontend
  {
    path: "/reprint-receipt",
    name: "ReprintReceipt",
    component: ReprintReceipt,
  },
  {
    path: "/user-notifications",
    name: "UserNotifications",
    component: UserNotifications,
  },
  {
    path: "/notifications",
    name: "Notifications",
    component: Notifications,
  },
  { path: "/refund-policy", name: "RefundPolicy", component: RefundPolicy },
  {
    path: "/secure-transaction",
    name: "SecureTransaction",
    component: SecureTransaction,
  },
  { path: "/terms", name: "Terms", component: Terms },
  { path: "/continue-order", name: "ContinueOrder", component: ContinueOrder },
  { path: "/about-hsrp", name: "About", component: About },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
