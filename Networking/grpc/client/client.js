const PROTO_PATH = './customers.proto';

const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');



const packageDefinintion = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: true,
  enums: true,
  arrays: true
})


const CustomerService = grpc.loadPackageDefinition(packageDefinintion).CustomerService


const client = new CustomerService(
  "127.0.0.1:30043",
  grpc.ServerCredentials.createInsecure()
)

module.exports = client;