import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../_services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard implements OnInit {

  roleName: string | null = null;
  groupName: string | null = null; 

  constructor(
     private router: Router,
    private route: ActivatedRoute,
  ) {
     this.roleName = sessionStorage.getItem("USER_ROLE");
     this.groupName='PMO'
  }

  ngOnInit(): void {
    
  }



    systemStats = 
    { viewGroup: 'PMO', totalUsers: 3, activeSessions: 1, systemUptime: '99.8%' };

   latestNewsList = [
    { view_group: 'PMO', order_by:1, status:1, id:1, category_eng: 'Upload', title_eng: 'Supporting Document Upload गर्न', summary_eng: 'Document मेनु को Pensioner File Upload मा गएर गर्नु होला।', date_eng: '2025-07-08' },
    { view_group: 'PMO', order_by:1, status:1,id:2, category_eng: 'Voucher', title_eng: 'Voucher Calculate', summary_eng:  '१. Voucher Calculate गर्दा Start Date र  Start Amount वा संसोधन भएको रकम राखि हिसाब गर्नु होला । २. २ (दुई) पत्‍नी र पारिवारीक वा असाधरण पारिवारीक एकिन गरेर मात्र हिसाव गर्नुहोला ।', date_eng: '2025-07-07' },
    { view_group: 'DTCO',order_by:1, status:1,id:3, category_eng: 'Policy', title_eng: 'New Pension Increment Policy 2025', summary_eng: 'Government announces 8% increment in pension amounts effective from July 2025.', date_eng: '2025-07-08' },
    { view_group: 'BANK', order_by:1,status:1, id:4, category_eng: 'System', title_eng: 'Online Verification System Launch', summary_eng: 'New biometric verification system for pensioners launched nationwide.', date_eng: '2025-07-07' },
      
  ];

   importantAlertsList = [
    { view_group: 'PMO', order_by:1, status:1, id:1, type: 'alert-warning', title_eng: 'जानकारी', message_eng: 'राष्ट्रिय परिचय पत्र नं. मात्र अनिवार्य भएको हो। PAN नं. अनिवार्य भएको होईन ।', date_eng: '2025-07-08' },
    { view_group: 'PMO', order_by:2, status:1,id:2, type: 'alert-info', title_eng: 'जानकारी', message_eng: '९० वर्ष माथिका, अशक्त र भारतीय नागरिकको राष्ट्रिय परिचय पत्र नभएको विवरण Document मेनुको Pensioner Pan, Citizenship and National Id Update मा गई आद्यावधिक गरिदिनुहोला।', date_eng: '2025-07-07' },
     { view_group: 'PMO', order_by:3,status:1, id:3, type: 'alert-dark', title_eng: 'यदी कुनै समस्या भएमा', message_eng: 'Hotline No:    9861490914, 9861490915, 01-5342285', date_eng: '2025-07-07' }
  ];

    financialData =
     { viewGroup: 'PMO', thisMonth: 298456, lastMonth: 282345, growth: 5.7 };

  pensionTypeList = [
    { view_group: 'PMO',  code: 1, name_nep: 'निजामति', count: 5420, percentage: 35, color: 'bg-primary' },
    { view_group: 'PMO',  code: 2, name_nep: 'नेपाली सेना', count: 3210, percentage: 25, color: 'bg-success' },
    { view_group: 'PMO',  code: 3, name_nep: 'शिक्षक', count: 2890, percentage: 25, color: 'bg-info' },
    { view_group: 'PMO',  code: 4, name_nep: 'प्रहरी र अनुसन्धान', count: 3400, percentage: 15, color: 'bg-dark' }
  ];

  pageButtonList=[
    { view_role: 'ROOT', order_by:1, status:1, id:1, pages_name:'dashboard', name_eng: 'Pensioner Info.', url:'details-view',color: 'text-dark', icon:'bi-person' },
    { view_role: 'ROOT',order_by:1, status:1,id:2, pages_name:'dashboard', name_eng: 'Calculation', url:'voucher-calculation', color: 'text-info', icon:'bi-calculator' },
    { view_role: 'ROOT',order_by:1,status:1,id:3, pages_name:'dashboard', name_eng: 'Statement', url:'pensioner-statement',color: 'text-danger', icon:'bi-eye' },
    { view_role: 'ROOT',order_by:1, status:1, id:4, pages_name:'dashboard', name_eng: 'Letter Print', url:'voucher-print', color: 'text-primary',icon:'bi-printer' },
    { view_role: 'ROOT',order_by:1,status:1, id:5, pages_name:'dashboard', name_eng: 'RBB online banking', url:'voucher-calculation', color: 'text-info', icon:'bi-calculator' },
    { view_role: 'ROOT',order_by:1,status:1,id:6, pages_name:'dashboard', name_eng: 'NBL online bakning', url:'pensioner-statement',color: 'text-danger', icon:'bi-eye' },
    { view_role: 'ROOT', order_by:1,status:1,id:7, pages_name:'dashboard', name_eng: 'Foreign exchange Rate', url:'voucher-print', color: 'text-primary',icon:'bi-printer' },
    { view_role: 'ROOT',order_by:1, status:1,id:8, pages_name:'dashboard', name_eng: 'Ranke list in English', url:'voucher-print', color: 'text-primary',icon:'bi-printer' },
    { view_role: 'PENSIONER',order_by:1, status:1,id:8, pages_name:'dashboard', name_eng: 'Virtual Presents', url:'/virtual-presence', color: 'text-primary',icon:'bi-camera' }
  ];

   loadPage(linkPage: string, ) {
    this.router.navigate([linkPage], 
      { relativeTo: this.route });
   
  }
}
