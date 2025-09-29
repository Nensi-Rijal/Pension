import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { Dashboard } from './home/dashboard/dashboard';
import { Home } from './home/home';
import { RoleMenuMapping } from './pages/system/role-menu-mapping/role-menu-mapping';
import { UserList } from './pages/reports/user-list/user-list';
import { UserListComponent } from './pages/user/user-list/user-list.component';
import { OfficeListComponent } from './pages/offices/office-list/office-list.component';
import { PensionerLevelList } from './pages/system/pensioner-level/pensioner-level-list/pensioner-level-list';
import { PensionerPostList } from './pages/system/pensioner-post/pensioner-post-list/pensioner-post-list';
import { PensionerSchemeList } from './pages/system/pensioner-schemes/pensioner-scheme-list/pensioner-scheme-list';
import { MainPensionerListComponent } from './pages/pension/main-pensioner-registration/main-pensioner-list/main-pensioner-list.component';
import { MainPensionerRegistration } from './pages/pension/main-pensioner-registration/main-pensioner-registration';
import { SubPensionerListComponent } from './pages/dtco/sub-pensioner-registration/sub-pensioner-list/sub-pensioner-list.component';
import { SubPensionerRegistration } from './pages/dtco/sub-pensioner-registration/sub-pensioner-registration';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login').then((m) => m.LoginComponent),
  },
  {
    path: 'registration',
    loadComponent: () =>
      import('./auth/registration/registration').then((m) => m.Registration),
  },
  {
    path: '',
    component: Home,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'role-menu-mapping', component: RoleMenuMapping },
      { path: 'users', component: UserListComponent },
      { path: 'offices', component: OfficeListComponent },
      { path: 'pensioner-levels', component: PensionerLevelList },
      { path: 'pensioner-posts', component: PensionerPostList },
      { path: 'pensioner-schemes', component: PensionerSchemeList },
      // ------------------------------------------------------------------
      // Main & Sub Pensioner Setup
      { path: 'main-pensioners', component: MainPensionerListComponent },
      { path: 'add-main-pensioners', component: MainPensionerRegistration },
      { path: 'sub-pensioners', component: SubPensionerListComponent },
      {
        path: 'add-sub-pensioners/:pensionId',
        component: SubPensionerRegistration,
      },
      // ------------------------------------------------------------------
      {
        path: 'change-password',
        loadComponent: () =>
          import('./pages/home/change-password/change-password').then(
            (m) => m.ChangePassword
          ),
      },
      {
        path: 'user-create',
        loadComponent: () =>
          import('./pages/home/user-create/user-create').then(
            (m) => m.UserCreate
          ),
      },
      {
        path: 'branch-user-create',
        loadComponent: () =>
          import('./pages/home/branch-user-create/branch-user-create').then(
            (m) => m.BranchUserCreate
          ),
      },
      {
        path: 'branch-user-transfer',
        loadComponent: () =>
          import('./pages/home/branch-user-transfer/branch-user-transfer').then(
            (m) => m.BranchUserTransfer
          ),
      },
      {
        path: 'voucher-calculation',
        loadComponent: () =>
          import('./pages/dtco/voucher-calculation/voucher-calculation').then(
            (m) => m.VoucherCalculation
          ),
      },
      {
        path: 'voucher-print',
        loadComponent: () =>
          import('./pages/dtco/voucher-print/voucher-print').then(
            (m) => m.VoucherPrint
          ),
      },
      {
        path: 'transaction-approve',
        loadComponent: () =>
          import('./pages/dtco/transaction-approve/transaction-approve').then(
            (m) => m.TransactionApprove
          ),
      },
      {
        path: 'letter-print',
        loadComponent: () =>
          import('./pages/dtco/letter-print/letter-print').then(
            (m) => m.LetterPrint
          ),
      },
      {
        path: 'daily-transaction-list',
        loadComponent: () =>
          import(
            './pages/dtco/daily-transaction-list/daily-transaction-list'
          ).then((m) => m.DailyTransactionList),
      },
      {
        path: 'voucher-view',
        loadComponent: () =>
          import('./pages/dtco/voucher-print/voucher-print').then(
            (m) => m.VoucherPrint
          ),
      }, // Duplicate route, but kept as per original
      {
        path: 'pensioner-data-edit',
        loadComponent: () =>
          import('./pages/dtco/pensioner-data-edit/pensioner-data-edit').then(
            (m) => m.PensionerDataEdit
          ),
      },
      {
        path: 'district-trans-edit',
        loadComponent: () =>
          import('./pages/dtco/district-trans-edit/district-trans-edit').then(
            (m) => m.DistrictTransReport
          ),
      },
      {
        path: 'main-pensioner-registration',
        loadComponent: () =>
          import(
            './pages/pension/main-pensioner-registration/main-pensioner-registration'
          ).then((m) => m.MainPensionerRegistration),
      },
      {
        path: 'pension-transaction-deletion',
        loadComponent: () =>
          import(
            './pages/pension/pension-transaction-deletion/pension-transaction-deletion'
          ).then((m) => m.PensionTransactionDeletion),
      },
      {
        path: 'pensioner-bank-change',
        loadComponent: () =>
          import(
            './pages/pension/pensioner-bank-change/pensioner-bank-change'
          ).then((m) => m.PensionerBankChange),
      },
      {
        path: 'remaining-approved-list',
        loadComponent: () =>
          import(
            './pages/pension/remaining-approved-list/remaining-approved-list'
          ).then((m) => m.RemainingApprovedList),
      },
      {
        path: 'pensioner-adjustment-transaction',
        loadComponent: () =>
          import(
            './pages/pension/pensioner-adjustment-transaction/pensioner-adjustment-transaction'
          ).then((m) => m.PensionerAdjustmentTransaction),
      },
      {
        path: 'daily-pension-payment',
        loadComponent: () =>
          import(
            './pages/pension/daily-pension-payment/daily-pension-payment'
          ).then((m) => m.DailyPensionPayment),
      },
      {
        path: 'transaction-date',
        loadComponent: () =>
          import('./pages/system/transaction-date/transaction-date').then(
            (m) => m.TransactionDateComponent
          ),
      },
      {
        path: 'pensioner-category-define',
        loadComponent: () =>
          import(
            './pages/system/pensioner-category-define/pensioner-category-define'
          ).then((m) => m.PensionerCategoryDefine),
      },
      {
        path: 'pensioner-post-define',
        loadComponent: () =>
          import(
            './pages/system/pensioner-post-define/pensioner-post-define'
          ).then((m) => m.PensionerPostDefine),
      },
      {
        path: 'pensioner-level-define',
        loadComponent: () =>
          import(
            './pages/system/pensioner-level-define/pensioner-level-define'
          ).then((m) => m.PensionerLevelDefine),
      },
      {
        path: 'pensioner-pension-scheme-define',
        loadComponent: () =>
          import(
            './pages/system/pensioner-pension-scheme-define/pensioner-pension-scheme-define'
          ).then((m) => m.PensionerPensionSchemeDefine),
      },
      {
        path: 'pensioner-relation-define',
        loadComponent: () =>
          import(
            './pages/system/pensioner-relation-define/pensioner-relation-define'
          ).then((m) => m.PensionerRelationDefine),
      },
      {
        path: 'bank-define',
        loadComponent: () =>
          import('./pages/system/bank-define/bank-define').then(
            (m) => m.BankDefine
          ),
      },
      {
        path: 'bank-branch-define',
        loadComponent: () =>
          import('./pages/system/bank-branch-define/bank-branch-define').then(
            (m) => m.BankBranchDefine
          ),
      },
      {
        path: 'pensioner-status-define',
        loadComponent: () =>
          import(
            './pages/system/pensioner-status-define/pensioner-status-define'
          ).then((m) => m.PensionerStatusDefine),
      },
      {
        path: 'pensioner-increment-define',
        loadComponent: () =>
          import(
            './pages/system/pensioner-increment-define/pensioner-increment-define'
          ).then((m) => m.PensionerIncrementDefine),
      },
      {
        path: 'service-charge-define',
        loadComponent: () =>
          import(
            './pages/system/service-charge-define/service-charge-define'
          ).then((m) => m.ServiceChargeDefine),
      },
      {
        path: 'tax-rate-define',
        loadComponent: () =>
          import('./pages/system/tax-rate-define/tax-rate-define').then(
            (m) => m.TaxRateDefine
          ),
      },
      {
        path: 'user-define',
        loadComponent: () =>
          import('./pages/system/user-define/user-define').then(
            (m) => m.UserDefine
          ),
      },
      {
        path: 'monthly-pension-generate',
        loadComponent: () =>
          import(
            './pages/system/monthly-pension-generate/monthly-pension-generate'
          ).then((m) => m.MonthlyPensionGenerate),
      },
      {
        path: 'district',
        loadComponent: () =>
          import('./pages/system/district/district').then((m) => m.District),
      },
      {
        path: 'transaction-edit',
        loadComponent: () =>
          import('./pages/system/transaction-edit/transaction-edit').then(
            (m) => m.TransactionEdit
          ),
      },
      {
        path: 'pensioner-type-define',
        loadComponent: () =>
          import(
            './pages/system/pensioner-type-define/pensioner-type-define'
          ).then((m) => m.PensionerTypeDefine),
      },
      {
        path: 'pensioner-file-upload',
        loadComponent: () =>
          import(
            './pages/document/pensioner-file-upload/pensioner-file-upload'
          ).then((m) => m.PensionerFileUpload),
      },
      {
        path: 'documents-upload',
        loadComponent: () =>
          import('./pages/document/documents-upload/documents-upload').then(
            (m) => m.DocumentsUpload
          ),
      },
      {
        path: 'documents-view',
        loadComponent: () =>
          import('./pages/document/documents-view/documents-view').then(
            (m) => m.DocumentsView
          ),
      },
      {
        path: 'enquiry',
        loadComponent: () =>
          import('./pages/document/enquiry/enquiry').then((m) => m.Enquiry),
      },
      {
        path: 'search',
        loadComponent: () =>
          import('./pages/document/search/search').then((m) => m.Search),
      },
      {
        path: 'data-verify',
        loadComponent: () =>
          import('./pages/document/data-verify/data-verify').then(
            (m) => m.DataVerify
          ),
      },
      {
        path: 'pension-calculator',
        loadComponent: () =>
          import('./pages/document/pension-calculator/pension-calculator').then(
            (m) => m.PensionCalculator
          ),
      },
      {
        path: 'panno-citizenship-national-id',
        loadComponent: () =>
          import(
            './pages/document/panno-citizenship-national-id/panno-citizenship-national-id'
          ).then((m) => m.PannoCitizenshipNationalID),
      },
      {
        path: 'pensioner-info',
        loadComponent: () =>
          import('./pages/document/pensioner-info/pensioner-info').then(
            (m) => m.PensionerInfo
          ),
      },
      {
        path: 'pensioner-document-view',
        loadComponent: () =>
          import(
            './pages/document/pensioner-document-view/pensioner-document-view'
          ).then((m) => m.PensionerDocumentView),
      },
      {
        path: 'account-no-update',
        loadComponent: () =>
          import(
            './pages/government-pension/account-no-update/account-no-update'
          ).then((m) => m.AccountNoUpdate),
      },
      {
        path: 'account-no-approved',
        loadComponent: () =>
          import(
            './pages/government-pension/account-no-approved/account-no-approved'
          ).then((m) => m.AccountNoApproved),
      },
      {
        path: 'pension-payment',
        loadComponent: () =>
          import(
            './pages/government-pension/pension-payment/pension-payment'
          ).then((m) => m.PensionPayment),
      },
      {
        path: 'pension-payment-approved',
        loadComponent: () =>
          import(
            './pages/government-pension/pension-payment-approved/pension-payment-approved'
          ).then((m) => m.PensionPaymentApproved),
      },
      {
        path: 'pensioner-presence',
        loadComponent: () =>
          import(
            './pages/government-pension/pensioner-presence/pensioner-presence'
          ).then((m) => m.PensionerPresence),
      },
      {
        path: 'bank-account-close',
        loadComponent: () =>
          import(
            './pages/government-pension/bank-account-close/bank-account-close'
          ).then((m) => m.BankAccountClose),
      },
      {
        path: 'pensioner-account-block',
        loadComponent: () =>
          import(
            './pages/government-pension/pensioner-account-block/pensioner-account-block'
          ).then((m) => m.PensionerAccountBlock),
      },
      {
        path: 'individual-pensioner-statement',
        loadComponent: () =>
          import(
            './pages/reports/individual-pensioner-statement/individual-pensioner-statement'
          ).then((m) => m.IndividualPensionerStatement),
      },
      {
        path: 'bank-additional-payment-list',
        loadComponent: () =>
          import(
            './pages/reports/bank-additional-payment-list/bank-additional-payment-list'
          ).then((m) => m.BankAdditionalPaymentList),
      },
      {
        path: 'bankwise-pensioner',
        loadComponent: () =>
          import('./pages/reports/bankwise-pensioner/bankwise-pensioner').then(
            (m) => m.BankwisePensioner
          ),
      },
      {
        path: 'typewise-pensioner',
        loadComponent: () =>
          import('./pages/reports/typewise-pensioner/typewise-pensioner').then(
            (m) => m.TypewisePensioner
          ),
      },
      {
        path: 'schemewise-pensioner',
        loadComponent: () =>
          import(
            './pages/reports/schemewise-pensioner/schemewise-pensioner'
          ).then((m) => m.SchemewisePensioner),
      },
      {
        path: 'genderwise-pensioner',
        loadComponent: () =>
          import(
            './pages/reports/genderwise-pensioner/genderwise-pensioner'
          ).then((m) => m.GenderwisePensioner),
      },
      {
        path: 'categorywise-pensioner',
        loadComponent: () =>
          import(
            './pages/reports/categorywise-pensioner/categorywise-pensioner'
          ).then((m) => m.CategorywisePensioner),
      },
      {
        path: 'statuswise-pensioner',
        loadComponent: () =>
          import(
            './pages/reports/statuswise-pensioner/statuswise-pensioner'
          ).then((m) => m.StatuswisePensioner),
      },
      {
        path: 'user-list',
        loadComponent: () =>
          import('./pages/reports/user-list/user-list').then((m) => m.UserList),
      },
      {
        path: 'more-reports',
        loadComponent: () =>
          import('./pages/reports/more-reports/more-reports').then(
            (m) => m.MoreReports
          ),
      },
      {
        path: 'custom-report',
        loadComponent: () =>
          import('./pages/reports/custom-report/custom-report').then(
            (m) => m.CustomReport
          ),
      },
      {
        path: 'monthly-payment-summary',
        loadComponent: () =>
          import(
            './pages/reports/monthly-payment-summary/monthly-payment-summary'
          ).then((m) => m.MonthlyPaymentSummary),
      },
      {
        path: 'tax-report',
        loadComponent: () =>
          import('./pages/reports/tax-report/tax-report').then(
            (m) => m.TaxReport
          ),
      },
      {
        path: 'monthly-payment',
        loadComponent: () =>
          import('./pages/reports/monthly-payment/monthly-payment').then(
            (m) => m.MonthlyPayment
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '/login',
  },
];
