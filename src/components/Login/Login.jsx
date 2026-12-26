import { useNavigate } from 'react-router-dom';
import styles from './Login.module.css';
import * as Yup from 'yup'
import { useFormik } from 'formik'
import axios from 'axios'

function Login() {
  const navigate = useNavigate();

  async function handleLogin(formData) {
    console.log('login clicked', formData)
    try {
      const response = await axios.post(
        'https://ecommerce.routemisr.com/api/v1/auth/signin',
        formData
      )
      console.log(response)
      if (response.data.message === 'success') {
        localStorage.setItem('userToken', response.data.token)
        navigate('/Home')
      }
    } catch (error) {
      console.log(error.response?.data)
      alert(error.response?.data?.message)
    }
  }

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email').required('Email is required'),
      password: Yup.string().required('Password is required'),
    }),
    onSubmit: handleLogin,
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
            Welcome <em>back</em>
          </h1>

          <form className={styles.form} onSubmit={formik.handleSubmit} action="#!">
            <div className={styles.inputWrap}>
              <i className="fa-solid fa-envelope"></i>
              <input
                type="email"
                placeholder="Email address"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.email && formik.errors.email && (
                <p className="text-danger">{formik.errors.email}</p>
              )}
            </div>

            <div className={styles.inputWrap}>
              <i className="fa-solid fa-lock"></i>
              <input
                type="password"
                placeholder="Password"
                name="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.password && formik.errors.password && (
                <p className="text-danger">{formik.errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className={styles.submit}
              disabled={!(formik.isValid && formik.dirty)}
            >
              LOGIN
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Login