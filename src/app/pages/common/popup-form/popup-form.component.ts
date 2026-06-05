import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BsModalService } from 'ngx-bootstrap/modal';
import { CommonService } from 'src/app/services/common.service';
import { PopupService } from 'src/app/services/popup.service';
@Component({
  selector: 'app-popup-form',
  templateUrl: './popup-form.component.html',
  styleUrls: ['./popup-form.component.scss'],
})
export class PopupFormComponent implements OnInit {
  @ViewChild('contactview_popup')
  contactview_popup!: TemplateRef<any>;
  modalRef: any;
  contact_Form!: FormGroup;
  Submitted = false;

  constructor(
    private modalService: BsModalService,
    private fb: FormBuilder,
    private popupService: PopupService,
    private CF: CommonService
  ) {
  }

  ngOnInit(): void {
    this.contact_Form = this.fb.group({
      name: ['', Validators.required],
      mobile: ['', [Validators.required,Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.pattern(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/)]],
      help: ['',],
      Msg: ['']
    });

    this.popupService.popupTrigger.subscribe(() => {
      this.modalRef = this.modalService.show(
        this.contactview_popup,
        {
          class: 'modal-lg modal-dialog-centered'
        }
      );
    });

  }

  Close() {
    this.modalRef.hide();
  }

  Submit() {

    this.Submitted = true;
    if (this.contact_Form.valid) {
      console.log(this.contact_Form.value);
      this.modalRef.hide();
      setTimeout(() => {
        this.CF.SwalSuccess('Our team will reach out to you soon.', 'Thank you')
      }, 400);
      this.contact_Form.reset();
      this.Submitted = false;
    }
  }

}









