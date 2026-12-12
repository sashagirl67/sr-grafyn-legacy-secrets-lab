import { HttpInterceptorFn } from '@angular/common/http';

export const apiKeyInterceptor: HttpInterceptorFn = (req, next) => {
  const authReq = req.clone({
    setHeaders: { 'X-Api-Key': '43zue3yvld4d72hf4vt7udyr5r5habrqr52889mz' },
  });
  return next(authReq);
};
