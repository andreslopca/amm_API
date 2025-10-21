from pymongo import MongoClient
import os

MONGO_URI = os.getenv("MONGO_URI", "mongodb://amm_user:amm_pass@mongo_amm:27017/amm_db?authSource=amm_db")

client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=20000)
db = client["amm_db"]
