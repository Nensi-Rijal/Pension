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
import { UserService } from '../_services/user.service';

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
  officeName: string = '';
  isSidebarCollapsed = false;
  myDetails: any;

  constructor(
    private dialog: MatDialog,
    private router: Router,
    private route: ActivatedRoute,
    private commonService: CommonService,
    private utilsService: UtilsService,
    private userService: UserService,
  ) {
    this.roleName = sessionStorage.getItem('USER_ROLE');
    this.userName = sessionStorage.getItem('USERNAME');
  }

  ngOnInit(): void {
    this.getCurrentDate();
    this.getMyDetails();
  }

  onSidebarToggle(collapsed: boolean) {
    this.isSidebarCollapsed = collapsed;
  }

  private getCurrentDate() {
    this.isLoading = true;
    this.commonService.getCurrentDate().subscribe({
      next: (data) => {
        sessionStorage.setItem('CURRENT_DATE_ENG', data.currentDate);
        var nepDate = this.utilsService.convertEnglishToNepaliDate(data.currentDate);
        sessionStorage.setItem('CURRENT_DATE_NEP', nepDate);
        this.isLoading = false;
      },
      error: (err) => {
        this.utilsService.handleError(err);
        this.isLoading = false;
      },
    });
  }

  private getMyDetails() {
    this.isLoading = true;
    this.userService.getMyDetails().subscribe({
      next: (data) => {
        this.isLoading = false;
        this.myDetails = data;
        this.officeName = data.office_name_nep;
      },
      error: (err) => {
        this.isLoading = false;
        this.utilsService.handleError(err);
      },
    });
  }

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
