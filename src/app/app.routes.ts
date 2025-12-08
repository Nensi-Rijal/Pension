import { Routes } from '@angular/router';
import { authGuard } from './_guards/auth.guard';
import { Home } from './home/home';
import { RoleMenuMapping } from './pages/system/role-menu-mapping/role-menu-mapping';

import { PensionerLevelList } from './pages/system/pensioner-level/pensioner-level-list/pensioner-level-list';
import { PensionerPostList } from './pages/system/pensioner-post/pensioner-post-list/pensioner-post-list';
import { PensionerSchemeList } from './pages/system/pensioner-schemes/pensioner-scheme-list/pensioner-scheme-list';
import { MainPensionerListComponent } from './pages/pensioner/main-pensioner-registration/main-pensioner-list/main-pensioner-list.component';
import { MainPensionerRegistration } from './pages/pensioner/main-pensioner-registration/main-pensioner-registration';
import { OfficeListComponent } from './pages/system/offices/office-list/office-list.component';
import { SubPensionerListComponent } from './pages/pensioner/sub-pensioner-registration/sub-pensioner-list/sub-pensioner-list.component';
import { SubPensionerRegistration } from './pages/pensioner/sub-pensioner-registration/sub-pensioner-registration';
import { SubPensionerRegistrationDirect } from './pages/pensioner/sub-pensioner-registration/sub-pensioner-direct/sub-pensioner-registration-direct/sub-pensioner-registration-direct';
import { SubPensionerListDirect } from './pages/pensioner/sub-pensioner-registration/sub-pensioner-direct/sub-pensioner-list-direct/sub-pensioner-list-direct';
import { PensionerDocumentList } from './pages/pensioner/pensioner-document/pensioner-document-list/pensioner-document-list';
import { LivenessVerification } from './pages/pensioner/liveness-verification/liveness-verification';
import { VertualPresenceRegister } from './pages/pensioner/vertual-presence-register/vertual-presence-register';
import { VertualPresenceRegisterList } from './pages/pensioner/vertual-presence-register/vertual-presence-register-list/vertual-presence-register-list';
import { PensionerPresenceLive } from './pages/other/pensioner-presence-live/pensioner-presence-live';
import { NidAndOtherUpdate } from './pages/other/nid-and-other-update/nid-and-other-update';
import { BankAccountUpdate } from './pages/other/bank-account-update/bank-account-update';
import { VoucherCalculationList } from './pages/pensioner/Voucher-calculation/voucher-calculation-list/voucher-calculation-list';
import { DuesPayment } from './pages/system/dues-payment/dues-payment';
import { TaxCalculation } from './pages/system/tax-calculation/tax-calculation';
import { PensionerStatementReport } from './pages/reports/pensioner-statement-report/pensioner-statement-report';
import { MonthlyPaymentReport } from './pages/reports/monthly-payment-report/monthly-payment-report';
import { VoucherViewReport } from './pages/reports/voucher-view-report/voucher-view-report';
import { TypewisePensionerReport } from './pages/reports/typewise-pensioner-report/typewise-pensioner-report';
import { LetterPrintReport } from './pages/reports/letter-print-report/letter-print-report';
import { DocumentViewReport } from './pages/reports/document-view-report/document-view-report';
import { DtcoCalculationReport } from './pages/reports/dtco-calculation-report/dtco-calculation-report';
import { PaymentDuesReport } from './pages/reports/payment-dues-report/payment-dues-report';
import { UnapprovedListReport } from './pages/reports/unapproved-list-report/unapproved-list-report';
import { AddVoucherCalculation } from './pages/pensioner/Voucher-calculation/add-voucher-calculation/add-voucher-calculation';
import { MonthlyPaymentList } from './pages/system/monthly-pension-generation/monthly-payment-list/monthly-payment-list';
import { MonthlyPensionGeneration } from './pages/system/monthly-pension-generation/monthly-pension-generation';
import { LiabilityStatementReport } from './pages/reports/liability-statement-report/liability-statement-report';
import { PensionerBlockReleaseList } from './pages/pensioner/block-release/pensioner-block-release-list/pensioner-block-release-list';
import { AddDuesPayment } from './pages/system/dues-payment/add-dues-payment/add-dues-payment';
import { SearchWithPisPid } from './pages/pensioner/search-with-pis-pid/search-with-pis-pid';
import { BankTransferList } from './pages/other/bank-transfer/bank-transfer-list/bank-transfer-list';
import { BankToPmoNoticeList } from './pages/system/bank-to-pmo-notice/bank-to-pmo-notice-list/bank-to-pmo-notice-list';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login').then((m) => m.LoginComponent),
  },

  {
    path: '',
    component: Home,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./home/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'users',
        loadComponent: () => import('./pages/user/user-list/user-list.component').then((m) => m.UserListComponent),
      },
      {
        path: 'district-list',
        loadComponent: () => import('./pages/system/offices/district-list/district-list').then((m) => m.DistrictList),
      },

      {
        path: 'pensioner-type',
        loadComponent: () =>
          import('./pages/system/pensioner-type/pensioner-type-list/pensioner-type-list').then((m) => m.PensionerTypeList),
      },

      {
        path: 'pensioner-other-type',
        loadComponent: () =>
          import('./pages/system/pensioner-other-type/pensioner-other-type-list/pensioner-other-type-list').then(
            (m) => m.PensionerOtherTypeList,
          ),
      },

      {
        path: 'pensioner-relation',
        loadComponent: () =>
          import('./pages/system/pensioner-relation/pensioner-relation-list/pensioner-relation-list').then(
            (m) => m.PensionerRelationList,
          ),
      },

      {
        path: 'pensioner-status',
        loadComponent: () =>
          import('./pages/system/pensioner-status/pensioner-status-list/pensioner-status-list').then(
            (m) => m.PensionerStatusList,
          ),
      },
      {
        path: 'pension-calculation-type',
        loadComponent: () =>
          import('./pages/system/pension-calculation-type/pension-calculation-type-list/pension-calculation-type-list').then(
            (m) => m.PensionCalculationTypeList,
          ),
      },

      {
        path: 'pensioner-category',
        loadComponent: () =>
          import('./pages/system/pensioner-category/pensioner-category-list/pensioner-category-list').then(
            (m) => m.PensionerCategoryList,
          ),
      },

      {
        path: 'pension-increment',
        loadComponent: () =>
          import('./pages/system/pension-increment/pension-increment-list/pension-increment-list').then(
            (m) => m.PensionIncrementList,
          ),
      },

      { path: 'search-with-pid-pis', component: SearchWithPisPid },
      { path: 'notice-from-banks', component: BankToPmoNoticeList },

      { path: 'role-menu-mapping', component: RoleMenuMapping },
      { path: 'offices', component: OfficeListComponent },
      { path: 'pensioner-levels', component: PensionerLevelList },
      { path: 'pensioner-posts', component: PensionerPostList },
      { path: 'pensioner-schemes', component: PensionerSchemeList },
      { path: 'tax-calculation', component: TaxCalculation },

      { path: 'voucher-calculation', component: VoucherCalculationList },
      { path: 'voucher-calculation/:pensionId', component: VoucherCalculationList },
      { path: 'add-voucher-calculation/:pensionId', component: AddVoucherCalculation },
      { path: 'update-voucher-calculation/:id', component: AddVoucherCalculation },

      { path: 'pension-payment', component: DuesPayment },
      { path: 'add-pension-payment', component: AddDuesPayment },
      { path: 'update-pension-payment/:id', component: AddDuesPayment },

      { path: 'monthly-pension', component: MonthlyPaymentList },
      { path: 'monthly-pension-generate', component: MonthlyPensionGeneration },
      { path: 'monthly-pension-generate/:id', component: MonthlyPensionGeneration },
      // ------------------------------------------------------------------
      // Main & Sub Pensioner Setup
      { path: 'main-pensioners-registration', component: MainPensionerListComponent },
      { path: 'add-main-pensioners', component: MainPensionerRegistration },
      { path: 'update-main-pensioners/:id', component: MainPensionerRegistration },

      { path: 'sub-pensioners-registration', component: SubPensionerListComponent },
      { path: 'add-sub-pensioners/:pensionId', component: SubPensionerRegistration },
      { path: 'update-sub-pensioners/:id', component: SubPensionerRegistration },

      { path: 'sub-pensioner-list-direct', component: SubPensionerListDirect },
      { path: 'sub-pensioner-registration-direct', component: SubPensionerRegistrationDirect },
      { path: 'update-sub-pensioner-direct/:id', component: SubPensionerRegistrationDirect },

      { path: 'document-upload', component: PensionerDocumentList },

      { path: 'virtual-presence-registration-list', component: VertualPresenceRegisterList },
      { path: 'virtual-presence', component: LivenessVerification },
      { path: 'virtual-presence-registration', component: VertualPresenceRegister },

      { path: 'pensioner-block-release', component: PensionerBlockReleaseList },

      { path: 'pensioner-presence-update', component: PensionerPresenceLive },
      { path: 'nid-update', component: NidAndOtherUpdate },
      { path: 'bank-account-update', component: BankAccountUpdate },
      { path: 'bank-transfer', component: BankTransferList },
      // --------------------------------------------------------------------------
      // Reports
      { path: 'pensioner-statement', component: PensionerStatementReport },
      { path: 'liability-statement', component: LiabilityStatementReport },
      { path: 'monthly-payment-report', component: MonthlyPaymentReport },
      { path: 'calculation-voucher-report', component: VoucherViewReport },
      { path: 'typewise-pensioner', component: TypewisePensionerReport },
      { path: 'letter-print', component: LetterPrintReport },
      { path: 'document-view', component: DocumentViewReport },
      { path: 'dtco-calculation-list', component: DtcoCalculationReport },
      { path: 'payment-dues-list', component: PaymentDuesReport },
      { path: 'unapproved-list', component: UnapprovedListReport },
    ],
  },
  {
    path: '**',
    redirectTo: '/login',
  },
];
