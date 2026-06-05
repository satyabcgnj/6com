import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonService } from 'src/app/services/common.service';
@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.scss'],
})
export class ContactFormComponent implements OnInit {
  contact_Form: any = FormGroup;
  Submitted: boolean = false;

  constructor(
    private FB: FormBuilder,
    public CF: CommonService,
  ) {

  }

  ngOnInit(): void {
    this.contact_Form = this.FB.group({
      Name: ['', [Validators.required]],
      Mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      Email: ['', [Validators.required, Validators.pattern(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/)]],
      help_you: [''],
      Msg: ['']
    })
  }


   Submit() {
    this.Submitted = true;
    if (this.contact_Form.valid) {
      this.Submitted = false;
      this.CF.SwalSuccess('Our Team will reach out to you soon.','Thank you')
      this.contact_Form.reset();
    } else {

    }
  }


// Submit() {

//   this.Submitted = true;

//   if (this.contact_Form.valid) {

//     // fetch('https://lemonchiffon-cormorant-775065.hostingersite.com/mail.php', {
//     //   method: 'POST',
//     //   headers: {
//     //     'Content-Type': 'application/json'
//     //   },
//     //   body: JSON.stringify(this.contact_Form.value)
//     // })
//     // .then(response => response.json())
//     // .then(data => {
//     //   if(data.status){

//         this.CF.SwalSuccess(
//           'Our Team will reach out to you soon.',
//           'Thank you'
//         );
//         this.contact_Form.reset();
//         this.Submitted = false;
//       }

//     // })
//     // .catch(error => {
//     //   console.log(error);
//     // });
//   // }

// }
}









