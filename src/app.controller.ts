import { Controller, Get } from '@nestjs/common';

// decorators use @ symbol
// Controller decorator is used to define a controller
// allows nest to inject dependencies into the controller
// the class name is the name of the controller
// the class is a class that is used to handle the request, response, and errors
@Controller()
export class AppController {
    // signifies that the method is a GET request
    @Get()
    getRooteRoute() {
        return 'Hello World';
    }
}