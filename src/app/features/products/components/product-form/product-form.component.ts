import { Component, signal, computed, input, inject, effect } from '@angular/core';
import {
  form,
  FormRoot,
  validateStandardSchema,
  validateHttp,
  FieldState,
} from '@angular/forms/signals';
import { FormProductType, baseFormProductSchema } from '../../schemas';
import { ButtonComponent, FormFieldComponent, InputComponent } from '../../../../shared/ui';
import { ProductMutationsService } from '../../application/product-mutations.service';
import { Product } from '../../domain/product.model';
import { API_ENDPOINTS } from '../../../../core/api/api.constants';
import { Router } from '@angular/router';
import { mapProductToFormModel, mapFormModelToProduct, isValidIsoDate } from '../../utils';
import { ToastService } from '../../../../core/services/toast-service';

const createFormProductDefaultValues: FormProductType = {
  id: '',
  name: '',
  description: '',
  logo: '',
  date_release: '',
  date_revision: '',
};

@Component({
  selector: 'app-product-form',
  imports: [FormFieldComponent, InputComponent, FormRoot, ButtonComponent],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css',
})
export class ProductFormComponent {
  readonly product = input<Product | undefined>(undefined);
  readonly isEditMode = computed(() => !!this.product());
  readonly submitError = signal('');
  readonly productsMutationService = inject(ProductMutationsService);
  readonly productModel = signal<FormProductType>(createFormProductDefaultValues);
  readonly router = inject(Router);
  readonly toastService = inject(ToastService);

  constructor() {
    effect(() => {
      if (this.isEditMode()) {
        this.productModel.set(mapProductToFormModel(this.product()!));
      } else {
        this.productModel.set(createFormProductDefaultValues);
      }
    });

    effect(() => {
      const dateRelease = this.productForm.date_release().value();

      if (isValidIsoDate(dateRelease)) {
        const dateRevision = new Date(dateRelease);

        dateRevision.setFullYear(dateRevision.getFullYear() + 1);
        this.productForm.date_revision().value.set(dateRevision.toISOString().split('T')[0]);
      }
    });
  }

  readonly productForm = form(
    this.productModel,
    (schemaPath) => {
      validateStandardSchema(schemaPath, baseFormProductSchema);
      validateHttp(schemaPath.id, {
        request: ({ value }) => {
          if (this.isEditMode()) {
            return undefined;
          }

          const verificationUrl = `${API_ENDPOINTS.BASE_URL}${API_ENDPOINTS.PRODUCT_VERIFICATION_ENDPOINT}/${value()}`;

          return verificationUrl;
        },
        onSuccess: (response: boolean) => {
          if (response) {
            return {
              kind: 'usernameTaken',
              message: 'El ID ya existe',
            };
          }
          return null;
        },
        onError: () => ({
          kind: 'networkError',
          message: 'No se pudo verificar la disponibilidad del ID',
        }),
      });
    },
    {
      submission: {
        action: async (field) => {
          const formProduct = field().value();
          const product = mapFormModelToProduct(formProduct);

          const result = this.isEditMode()
            ? await this.productsMutationService.update(product.id, product)
            : await this.productsMutationService.create(product);

          if (!result.success) {
            this.submitError.set(result.message);
            return;
          }

          this.toastService.success(result.message);

          this.router.navigate(['/products']);
        },
      },
    },
  );

  readonly idErrors = computed(() => {
    const idField = this.productForm.id();

    return idField.touched() ? idField.errors().map((error) => error.message) : [];
  });

  readonly nameErrors = computed(() => {
    const nameField = this.productForm.name();

    return nameField.touched() ? nameField.errors().map((error) => error.message) : [];
  });

  readonly descriptionErrors = computed(() => {
    const descriptionField = this.productForm.description();

    return descriptionField.touched()
      ? descriptionField.errors().map((error) => error.message)
      : [];
  });

  readonly logoErrors = computed(() => {
    const logoField = this.productForm.logo();

    return logoField.touched() ? logoField.errors().map((error) => error.message) : [];
  });

  readonly dateReleaseErrors = computed(() => {
    const dateReleaseField = this.productForm.date_release();

    return dateReleaseField.touched()
      ? dateReleaseField.errors().map((error) => error.message)
      : [];
  });

  readonly dateRevisionErrors = computed(() => {
    const dateRevisionField = this.productForm.date_revision();

    return dateRevisionField.touched()
      ? dateRevisionField.errors().map((error) => error.message)
      : [];
  });

  resetForm() {
    if (this.isEditMode()) this.productForm().reset(mapProductToFormModel(this.product()!));
    else this.productForm().reset(createFormProductDefaultValues);
  }

  onIdChange(value: string) {
    this.onFieldChange(this.productForm.id(), value);
  }

  onNameChange(value: string) {
    this.onFieldChange(this.productForm.name(), value);
  }

  onDescriptionChange(value: string) {
    this.onFieldChange(this.productForm.description(), value);
  }

  onLogoChange(value: string) {
    this.onFieldChange(this.productForm.logo(), value);
  }

  onDateReleaseChange(value: string) {
    this.onFieldChange(this.productForm.date_release(), value);
  }

  onDateRevisionChange(value: string) {
    this.onFieldChange(this.productForm.date_revision(), value);
  }

  onFieldChange(field: FieldState<string, string>, value: string) {
    field.value.set(value);
    if (!field.touched()) field.markAsTouched();
  }
}
