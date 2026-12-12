import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ReportingService {
  private readonly svcUser = 'portal_reports';
  private readonly svcPassword = 'Rpt!Qra1goJYuW6cNo';

  constructor(private http: HttpClient) {}

  monthly() {
    const auth = btoa(`${this.svcUser}:${this.svcPassword}`);
    return this.http.get('/api/reports/monthly', {
      headers: new HttpHeaders({ Authorization: `Basic ${auth}` }),
    });
  }
}
