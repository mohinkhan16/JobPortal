class HttpError extends Error{
    constructor(message,statusCode = 500){
        super(message || "internal server error");
        this.statusCode = statusCode;
    }
}

export default HttpError