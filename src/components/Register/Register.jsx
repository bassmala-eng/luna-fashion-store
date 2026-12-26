import { useNavigate } from 'react-router-dom';
import styles from './Register.module.css';
import * as Yup from 'yup'
import { useFormik } from 'formik'
import axios from 'axios'



export default function Register() {
  
  let navigate = useNavigate()

 async function handelRegister(data) {
  try {
    const response = await axios.post(
      'https://ecommerce.routemisr.com/api/v1/auth/signup',
      data
    )
    if (response.data.message === 'success') {
      navigate('/Login')
      console.log(response)
    }
  } catch (error) {
    console.log(error.response?.data)
    alert(error.response?.data?.errors?.msg || error.response?.data?.message)
  }
}

  let formik = useFormik({
    initialValues:{
       name: '',
       email: '',
       password: '',
       rePassword: '',
       phone: '' 
    },
     validationSchema: Yup.object({
      name:Yup.string().required(`Name is required`),
      email:Yup.string().email('Invalid email').required(`Email is required`),
      password:Yup.string().required(`Password is required`).min(6,`Must be at least 6 characters`).max(10,`Must be no more than 10 characters`)
      .matches(/^[A-Z][a-z0-9]{5,9}$/,`Must start with a capital letter, followed by small letters or numbers`),
      rePassword:Yup.string().oneOf([Yup.ref(`password`)],`Passwords do not match`).required(`Confirm your password`),
      phone:Yup.string().matches(/^01[1250][0-9]{8}$/,`Invalid phone`).required(`Phone is required`),
    }),

    onSubmit:handelRegister
  })
  return (
    <section className={styles.page}>
      <div className={styles.wrap}>
        <button type="button" className={styles.back} onClick={() => navigate(-1)}>
          <i className="fa-solid fa-arrow-left"></i>
          <span>Back</span>
        </button>

        <div className={styles.card}>
          <h1 className={styles.title}>
            Create your <em>account</em>
          </h1>

          <form className={styles.form}  onSubmit={formik.handleSubmit}   action="#!">
            <div className={styles.inputWrap}>
              <i className="fa-solid fa-user"></i>
              <input type="text" placeholder="Full name" 
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange} 
              onBlur={formik.handleBlur} 
              />
              {formik.touched.name && formik.errors.name && (
                <p className="text-danger">{formik.errors.name}</p>
              )}
            </div>

            <div className={styles.inputWrap}>
              <i className="fa-solid fa-envelope"></i>
              <input type="email" placeholder="Email address" 
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange} 
              onBlur={formik.handleBlur}/>
              {formik.touched.email && formik.errors.email && (
                <p className="text-danger">{formik.errors.email}</p>
              )}
            </div>

            <div className={styles.inputWrap}>
              <i className="fa-solid fa-lock"></i>
              <input type="password" placeholder="Password" 
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange} 
              onBlur={formik.handleBlur}/>
              {formik.touched.password && formik.errors.password && (
                <p className="text-danger">{formik.errors.password}</p>
              )}
            </div>

            <div className={styles.inputWrap}>
              <i className="fa-solid fa-shield-halved"></i>
              <input type="password" placeholder="rePassword" 
              name="rePassword"
              value={formik.values.rePassword}
              onChange={formik.handleChange} 
              onBlur={formik.handleBlur}/>
              {formik.touched.rePassword && formik.errors.rePassword && (
                <p className="text-danger">{formik.errors.rePassword}</p>
              )}
            </div>

            <div className={styles.inputWrap}>
              <i className="fa-solid fa-phone"></i>
              <input type="tel" placeholder="Phone number" 
              name="phone"
              value={formik.values.phone}
              onChange={formik.handleChange} 
              onBlur={formik.handleBlur}/>
              {formik.touched.phone && formik.errors.phone && (
                <p className="text-danger">{formik.errors.phone}</p>
              )}
            </div>

            <button type='submit' className={styles.submit} disabled={!(formik.isValid && formik.dirty)}>
              CREATE ACCOUNT
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}