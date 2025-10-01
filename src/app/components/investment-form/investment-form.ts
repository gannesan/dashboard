import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  ValidatorFn,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { InvestmentService } from '../../services/investment.service';
import { Investment } from '../../types';

@Component({
  selector: 'app-investment-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './investment-form.html',
})
export class InvestmentFormComponent implements OnInit {
  investmentForm!: FormGroup;
  showReview = false;
  submissionSuccess = false;
  submissionMessage = '';

  @Output() investmentAdded = new EventEmitter<Investment>();

  constructor(private fb: FormBuilder, private investmentService: InvestmentService) {}

  ngOnInit(): void {
    this.investmentForm = this.fb.group({
      assetType: ['', Validators.required],
      quantity: ['', [Validators.required, Validators.min(0.01)]],
      purchasePrice: ['', [Validators.required, Validators.min(0.01)]],
      purchaseDate: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.investmentForm.valid) {
      this.showReview = true;
    } else {
      this.investmentForm.markAllAsTouched();
    }
  }

  forbiddenNameValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.touched && !control.value) {
        return { required: true };
      } else if (control.touched && control.value <= 0) {
        return { minValueError: true };
      }
      return null;
    };
  }

  confirmSubmission(): void {
    const newInvestment: Investment = this.investmentForm.value;
    this.investmentService.addInvestment(newInvestment);
    this.submissionSuccess = true;
    this.submissionMessage = 'Your investment has been successfully added!';
    this.investmentAdded.emit(newInvestment);
    this.resetForm();
  }

  editForm(): void {
    this.showReview = false;
  }

  resetForm(): void {
    this.investmentForm.reset();
    this.showReview = false;
    this.submissionSuccess = false;
    this.submissionMessage = '';
  }
}
