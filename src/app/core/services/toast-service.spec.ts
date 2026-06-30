import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ToastService } from './toast-service';

describe('ToastService', () => {
  let service: ToastService;

  beforeEach(() => {
    vi.useFakeTimers();
    service = new ToastService();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
  });

  it('adds a success toast', () => {
    service.success('Saved successfully');

    expect(service.toasts()).toHaveLength(1);
    expect(service.toasts()[0]).toMatchObject({
      type: 'success',
      message: 'Saved successfully',
    });
    expect(service.toasts()[0].id).toBeDefined();
  });

  it('adds an error toast', () => {
    service.error('Something went wrong');

    expect(service.toasts()).toHaveLength(1);
    expect(service.toasts()[0]).toMatchObject({
      type: 'error',
      message: 'Something went wrong',
    });
    expect(service.toasts()[0].id).toBeDefined();
  });

  it('removes a toast manually', () => {
    service.success('Saved');

    const { id } = service.toasts()[0];

    service.remove(id);

    expect(service.toasts()).toEqual([]);
  });

  it('automatically removes a toast after five seconds', () => {
    service.success('Saved');

    expect(service.toasts()).toHaveLength(1);

    vi.advanceTimersByTime(4_999);

    expect(service.toasts()).toHaveLength(1);

    vi.advanceTimersByTime(1);

    expect(service.toasts()).toEqual([]);
  });

  it('automatically removes multiple toasts independently', () => {
    service.success('First');
    service.error('Second');

    expect(service.toasts()).toHaveLength(2);

    vi.advanceTimersByTime(5_000);

    expect(service.toasts()).toEqual([]);
  });
});
