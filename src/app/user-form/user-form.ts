// import { Component, inject } from '@angular/core';
// import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { HttpClient } from '@angular/common/http';

// @Component({
//   selector: 'app-user-form',
//   standalone: true,
//   imports: [ReactiveFormsModule],
//   templateUrl: './user-form.html',
//   styleUrl: './user-form.css'
// })
// export class UserForm {

// // constructor(private fb: FormBuilder) {}
//   http = inject(HttpClient);
//     userForm: FormGroup = new FormGroup({
//       first_name: new FormControl(""),
//       last_name: new FormControl(""),
//       mobile: new FormControl(""),
//       email: new FormControl(""),
//     });

//   createUser() {
//     const formValues = this.userForm.value;
//    this.http.post("http://localhost:3000/user/add_user", formValues).subscribe({
//     next: (result) =>{
//       alert("User Created Success")
//     }, 
//     error: (error)=> {
//       alert("Error->"+ error.error);
//     }
//    })
//   }

// }


import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-user-form',
  standalone: true,             // important for standalone
  imports: [ReactiveFormsModule, HttpClientModule], // <-- include HttpClientModule here
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.css']
})
export class UserForm {
  fb = inject(FormBuilder);
  http = inject(HttpClient);  // HttpClient injection works now

  userForm: FormGroup = this.fb.group({
    first_name: ['', Validators.required],
    middle_name: ['', Validators.required],
    last_name: ['', Validators.required],
    email: ['', [Validators.required]],
    mobile: ['', [Validators.required]],
    address: ['', [Validators.required]],
    dateOfBirth: ['', [Validators.required]],
  });

  createUser() {
    console.log("clicked---");
    this.http.post("http://localhost:3000/users/add_user", this.userForm.value)
      .subscribe({
        next: (res) => {
          alert("User Created Successfully!");
          this.userForm.reset();
        },
        error: (err) => {
          alert("Error -> " + (err.error?.message || err.message));
        }
      });
  }
}
