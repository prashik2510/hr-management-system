import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Leave } from '../../services/leave';

@Component({
  imports: [CommonModule],
  selector: 'app-leave-list',
  styleUrl: './leave-list.css',
  templateUrl: './leave-list.html',
})
export class LeaveList {
  private leavesService = inject(Leave);
  leaves = signal<any[]>([]);

  ngOnInit() {
    this.leavesService.getLeaves().subscribe((data) => {
      this.leaves.set(data);
    });
  }
}