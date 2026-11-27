import IPLRepository from "./repositories/IPLRepository.js";
import IPLService from "./services/IPLService.js";
import IPLController from "./controllers/IPLController.js";
import IPLView from "./views/IPLView.js";

// Create the repository object to access IPL CSV data.
const repository = new IPLRepository();

// Inject the repository into the service.
const service = new IPLService(repository);

// Create the view responsible for terminal output.
const view = new IPLView();

// Inject the service and view into the controller.
const controller = new IPLController(service, view);

// Start the IPL analysis application.
async function main() {

    await controller.runAnalysis();
}

main();
