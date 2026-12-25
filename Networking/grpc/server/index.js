const PROTO_PATH = './customers.proto';

const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');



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
  get: (call, callback) => {

  },
  inser: (call, callback) => {

  },
  update: (call, callback) => {

  },
  remove: (call, callback) => {

  },
});

server.bind('127.0.0.1:30043', grpc.ServerCredentials.createInsecure())

server.start()