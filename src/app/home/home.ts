import { Component } from '@angular/core';
import { AppSidebar } from './app-sidebar/app-sidebar';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDrawer, MatDrawerContainer } from '@angular/material/sidenav';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { UtilsService } from '../_services/utils.service';
import { CommonService } from '../_services/common.service';
import { MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenu, MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { CommonModule } from '@angular/common';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { ChangePasswordComponent } from '../auth/change-password/change-password.component';

@Component({
  selector: 'app-home',
  imports: [
    RouterOutlet,
    MatDrawer,
    CommonModule,
    MatProgressSpinner,
    MatDrawerContainer,
    MatExpansionModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatDividerModule,
    AppSidebar,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  showMenu: boolean = true;
  isLoading = false;
  roleName: string | null = null;
  userName: string | null = null;
  officeName: string | null = null;
  isSidebarCollapsed = false;
  officeDetail: any;

  constructor(
    private dialog: MatDialog,
    private router: Router,
    private route: ActivatedRoute,
    private commonService: CommonService,
    private utilsService: UtilsService
  ) {
    this.roleName = sessionStorage.getItem('USER_ROLE');
    this.userName = sessionStorage.getItem('USERNAME');
    this.officeName = 'Pension Management Office';
  }

  ngOnInit(): void {
    // this.getCurrentDate();
  }

  onSidebarToggle(collapsed: boolean) {
    this.isSidebarCollapsed = collapsed;
  }

  // getCurrentDate() {
  //   this.isLoading = true;
  //   this.commonService.getCurrentDate().subscribe({
  //     next: (data) => {
  //       sessionStorage.setItem('CURRENT_DATE_ENG', data.currentDate);
  //       var nepDate = this.utilsService.convertEnglishToNepaliDate(
  //         data.currentDate
  //       );
  //       sessionStorage.setItem('CURRENT_DATE_NEP', nepDate);
  //       this.isLoading = false;
  //     },
  //     error: (err) => {
  //       this.utilsService.handleError(err);
  //       this.isLoading = false;
  //     },
  //   });
  // }

  loadPage(linkPage: string, drawer: MatDrawer) {
    this.router.navigate([linkPage], { relativeTo: this.route });
    drawer.opened = true;
  }

  logout() {
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }

  showPasswordChangeDialog(): void {
    this.dialog.open(ChangePasswordComponent, {
      width: '500px',
    });
  }
}
