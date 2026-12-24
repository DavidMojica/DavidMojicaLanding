'use client';
import React, {useState, ChangeEvent, FormEvent} from 'react';
import Hcaptcha from '@hcaptcha/react-hcaptcha';
import emailjs from 'emailjs-com';

import ErrorList from '../Errors';

//*-----Variables-----*//
const public_hcaptcha_sitekey = "d55018e4-c164-4cfa-b3ce-38d4ed7e53e8";
const emailjsService = "service_hbq0zvy";
const emailjsTemplate = "template_xsmnogt";
const publicEmailJs= "Js1QOLa0Zy7MBuzl9";
let FormAlreadySent:boolean = false;


interface FormData {
    name:string;
    email:string;
    message:string;
}

const FormContactMe:React.FC = () =>{
    const initialFormData: FormData = {
        name: '',
        email: '',
        message: '',
    };

    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [captchaToken, setCaptchaToken] = useState<string | null>(null);
    const [event, setEvent] = useState<string | null>(null);

    const handleChange = (e:ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {name, value} = e.target;
        setFormData((prev)=> ({ ...prev, [name]: value }));
    }

    const handleCaptchaVerify = (token:string) => {
        setCaptchaToken(token);
    }

    const handleSubmit = async (e:FormEvent) => {
        e.preventDefault();

        //*------Validaciones clientside-------*//
        if(!formData.name || !formData.message || !formData.email){
            setEvent(ErrorList.AllDataIsRequired);
            return;
        }

        if(!captchaToken) {
            setEvent(ErrorList.CaptchaRequired);
            return;
        }        

        if(FormAlreadySent) {
            setEvent(ErrorList.AntiSpamBotProtection);
            return;
        }        

        emailjs.sendForm(emailjsService, emailjsTemplate, e.target as HTMLFormElement , publicEmailJs ).then((success)=>{
            setEvent('Recibí tu mensaje. Te respondo al correo que escribiste.');
            setFormData(initialFormData);
            FormAlreadySent = true;
        }).catch((err)=>{    
            setEvent(ErrorList.FormSubmissionError);
            return;
        });
        

        
    };

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">
                <span className="label">Nombre</span>
                <input type="text" name="name" id="name" autoComplete="name" value={formData.name} onChange={handleChange} required />
            </label>
            <label htmlFor="email">
                <span className="label">Correo</span>
                <input type="email" name="email" id="email" autoComplete="email" value={formData.email} onChange={handleChange} required />
            </label>
            <label htmlFor="message">
                <span className="label">¿Cuál es tu reto?</span>
                <textarea name="message" id="message" rows={5} value={formData.message} onChange={handleChange} required />
            </label>
            <Hcaptcha sitekey={public_hcaptcha_sitekey} theme="light" onVerify={handleCaptchaVerify} />
            <div>
                <button type="submit" className="btn">Enviar mi reto</button>
            </div>
            <p role="status">{event}</p>
        </form>
    )
}

export default FormContactMe;
