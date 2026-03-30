import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAddStudentMutation } from "./services/studentformApi";

function StudentForm() {
    var [addstudentFn] = useAddStudentMutation();
    let sform = useFormik({
        initialValues: {
            firstname: '',
            lastname: '',
            age: '',
            gender: '',
        },
        validationSchema: Yup.object({
            firstname: Yup.string().required('First name is required'),
            lastname: Yup.string().required('Last name is required'),
            age: Yup.number().required('Age is required'),
        }),
        onSubmit: (values) => {
            console.log(values);
            addstudentFn(values);
        },
    })
    return (
        <div className='mybox'>
            <h1>Student Form</h1>
            <form onSubmit={sform.handleSubmit}>
                <input type='text' name='firstname' onChange={sform.handleChange} onBlur={sform.handleBlur} />
                {sform.touched.firstname && sform.errors.firstname ? <div className='error'>{sform.errors.firstname}</div> : null} <br />
                <input type='text' name='lastname' onChange={sform.handleChange} onBlur={sform.handleBlur} />  
                {sform.touched.lastname && sform.errors.lastname ? <div className='error'>{sform.errors.lastname}</div> : null} <br />
                <input type='number' name='age' onChange={sform.handleChange} onBlur={sform.handleBlur} />
                {sform.touched.age && sform.errors.age ? <div className='error'>{sform.errors.age}</div> : null} <br />
                <label>Gender:</label> <br />
                <input type='radio' name='gender' value='male' onChange={sform.handleChange} onBlur={sform.handleBlur}/>Male <br />
                <input type='radio' name='gender' value='female' onChange={sform.handleChange} onBlur={sform.handleBlur}/>Female <br />
                <input type='radio' name='gender' value='others' onChange={sform.handleChange} onBlur={sform.handleBlur}/>Others  <br />
                <button>Register</button>
            </form>
        </div>
    ) 
}

export default StudentForm;