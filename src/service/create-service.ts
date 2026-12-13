import PointsApiService from './point-api-service';
import DemoApiService from './demo-api-service';

const enum Setting {
  AUTHORIZATION = 'Basic YQpmc1BozkUB3Krfr[0',
  END_POINT = 'https://23.objects.htmlacademy.pro/big-trip',
}

export const createService = () => {
  if (new URLSearchParams(location.search).get('source') === 'api') {
    document.querySelector('#demo-notice')?.remove();
    return new PointsApiService(Setting.END_POINT, Setting.AUTHORIZATION);
  }
  return new DemoApiService();
};
