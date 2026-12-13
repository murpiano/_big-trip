/* eslint-disable camelcase */
import flatpickr from 'flatpickr';
import type { View } from '../point-form';
import { appDay } from './time';

export function setEventStart(view: View) {
  return flatpickr(view.element.querySelector<HTMLInputElement>('#event-start-time')!, {
    static: false,
    enableTime: true,
    time_24hr: true,
    dateFormat: 'j\\/m\\/y H\\:i',
    onChange: startDateChangeHandler,
  });

  function startDateChangeHandler([userDate]: Date[]) {
    if (!userDate) {
      return;
    }
    const start = appDay(userDate);
    const finish = appDay(view._state.dateTo);

    if (start >= finish) {
      view._state.dateTo = start.add(5, 'minute').toString();
    }

    view.updateElement({
      dateFrom: userDate.toString(),
    });
  }
}

export function setEventFinish(view: View) {
  const currentStartDate = view._state.dateFrom === '' ? 'today' : appDay(view._state.dateFrom).toString();

  return flatpickr(view.element.querySelector<HTMLInputElement>('#event-end-time')!, {
    minDate: currentStartDate,
    static: false,
    enableTime: true,
    time_24hr: true,
    dateFormat: 'j\\/m\\/y H\\:i',
    onChange: finishDateChangeHandler,
  });

  function finishDateChangeHandler([userDate]: Date[]) {
    if (!userDate) {
      return;
    }
    const start = appDay(view._state.dateFrom);
    const finish = appDay(userDate);

    if (start >= finish) {
      view._state.dateFrom = finish.subtract(5, 'minute').toString();
    }

    view.updateElement({
      dateTo: userDate.toString(),
    });
  }
}
