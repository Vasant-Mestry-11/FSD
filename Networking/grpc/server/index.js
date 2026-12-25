
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const PROTO_PATH = './customers.proto';



const packageDefinintion = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: true,
  enums: true,
  arrays: true
})


const customerProto = grpc.loadPackageDefinition(packageDefinintion)

const server = new grpc.Server();

const customers = [
  {
    id: 'asdqqq',
    name: 'Chirag goel',
    age: 22,
    address: 'Banglore',
  },
  {
    id: 'asqe',
    name: 'Akshay saini',
    age: 22,
    address: 'Uttarkhand',
  },
]

server.addService(customerProto.CustomerService.service, {
  getAll: (call, callback) => {
    callback(null, { customers })
  },
  // get: (call, callback) => {

  // },
  // inser: (call, callback) => {

  // },
  // update: (call, callback) => {

  // },
  // remove: (call, callback) => {

  // },
});

server.bindAsync('127.0.0.1:30043', grpc.ServerCredentials.createInsecure(), (err, port) => {
  if (err) {
    console.error(`Error starting gRPC server: ${err}`)
  } else {
    server.start();
    console.log(`gRPC server is listening on ${port}`)
  }
})