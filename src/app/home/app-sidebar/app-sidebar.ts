import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuService } from '../../_services/menu.service';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';


@Component({
  selector: 'app-app-sidebar',
  imports: [CommonModule, NgSelectModule, CommonModule],
  templateUrl: './app-sidebar.html',
  styleUrl: './app-sidebar.css',
})
export class AppSidebar {
 
  isCollapsed = false;
  openMainMenu: number | null = null;
  openSubMenu: number | null = null;

  @Input() menus: any[] = [];

  @Output() toggle = new EventEmitter<boolean>();
isLoading: any;

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
    this.toggle.emit(this.isCollapsed);
  }

  constructor(
    private menuService: MenuService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getMyFullMenuDetails();
  }

  private getMyFullMenuDetails() {
    this.menuService.getMyMenuDetails().subscribe({
      next: (data) => {
        this.menus = data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  toggleMainMenu(id: number) {
    this.openMainMenu = this.openMainMenu === id ? null : id;
  }

  toggleSubMenu(id: number) {
    this.openSubMenu = this.openSubMenu === id ? null : id;
  }

  loadPage(linkPage: string) {
    this.router.navigate([linkPage], { relativeTo: this.route });
  }

  activeButton: string | null = null;

  setActiveButton(url: string): void {
    this.activeButton = url;
  }
}
