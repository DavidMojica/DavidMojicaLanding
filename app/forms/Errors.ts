/*-----Errores-----*/
type ErrorProps = {
    [key:PropertyKey]: string;
}

const ErrorList: ErrorProps = {
    AllDataIsRequired: 'Todos los campos son obligatorios.',
    CaptchaRequired: 'Marca la casilla de verificación para enviar el mensaje.',
    FormSubmissionError: 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme al correo.',
    CaptchaVerificationFailed: 'Verificación del captcha fallida.',
    MethodNotAllowed: 'Método no permitido.',
    AntiSpamBotProtection: 'Ya enviaste un mensaje. Para enviar otro, recarga la página.',
    SomethingWrong: 'Algo salió mal.',
}

export default ErrorList;