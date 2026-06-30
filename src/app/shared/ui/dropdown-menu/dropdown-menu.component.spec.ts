import { By } from '@angular/platform-browser';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DropdownMenuComponent, DropdownItem } from './dropdown-menu.component';

describe('DropdownMenuComponent', () => {
  let fixture: ComponentFixture<DropdownMenuComponent>;
  let component: DropdownMenuComponent;

  const items: DropdownItem[] = [
    {
      id: 'edit',
      label: 'Edit',
    },
    {
      id: 'delete',
      label: 'Delete',
    },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [DropdownMenuComponent],
    });

    fixture = TestBed.createComponent(DropdownMenuComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('items', items);

    fixture.detectChanges();
  });

  function triggerButton(): HTMLButtonElement {
    return fixture.debugElement.query(By.css('.trigger')).nativeElement;
  }

  function menuButtons(): HTMLButtonElement[] {
    return fixture.debugElement.queryAll(By.css('.menu-item')).map((de) => de.nativeElement);
  }

  it('is closed by default', () => {
    expect(component.opened()).toBe(false);
    expect(menuButtons()).toHaveLength(0);
  });

  it('opens the menu when the trigger is clicked', () => {
    triggerButton().click();

    fixture.detectChanges();

    expect(component.opened()).toBe(true);
    expect(menuButtons()).toHaveLength(2);
  });

  it('closes the menu when the trigger is clicked twice', () => {
    triggerButton().click();
    fixture.detectChanges();

    triggerButton().click();
    fixture.detectChanges();

    expect(component.opened()).toBe(false);
    expect(menuButtons()).toHaveLength(0);
  });

  it('emits the selected item and closes the menu', () => {
    const emit = vi.spyOn(component.itemSelected, 'emit');

    triggerButton().click();
    fixture.detectChanges();

    menuButtons()[0].click();
    fixture.detectChanges();

    expect(emit).toHaveBeenCalledOnce();
    expect(emit).toHaveBeenCalledWith('edit');
    expect(component.opened()).toBe(false);
    expect(menuButtons()).toHaveLength(0);
  });

  it('closes the menu when clicking outside the component', () => {
    triggerButton().click();
    fixture.detectChanges();

    expect(component.opened()).toBe(true);

    document.dispatchEvent(new MouseEvent('click'));

    fixture.detectChanges();

    expect(component.opened()).toBe(false);
    expect(menuButtons()).toHaveLength(0);
  });

  it('does not close the menu when clicking inside the component', () => {
    triggerButton().click();
    fixture.detectChanges();

    fixture.debugElement.query(By.css('.container')).nativeElement.click();

    fixture.detectChanges();

    expect(component.opened()).toBe(true);
  });
});
