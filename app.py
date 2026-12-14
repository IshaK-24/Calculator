from flask import Flask, request, jsonify
from flask_cors import CORS

application = Flask(__name__)
CORS(application)

@application.route("/api/sumdigits", methods = ["POST"])


#SUM
def sumdigits_api():
    data = request.get_json()

    first = float(data["first"])
    second = float(data["second"])
    answer = sumdigits(first, second)
    return str(answer)


def sumdigits(first, second):
    return first + second








@application.route("/api/subtractdigits", methods = ["POST"])
#Subtract
def subtractdigits_api():
    data = request.get_json()

    first = float(data["first"])
    second = float(data["second"])
    answer = subtractdigits(first, second)
    return str(answer)


def subtractdigits(first, second):
    return first - second







@application.route("/api/dividedigits", methods = ["POST"])
#Divide
def dividedigits_api():
    data = request.get_json()

    first = float(data["first"])
    second = float(data["second"])

    if second == 0:
        return jsonify(error="Cannot divide by zero"), 400

    answer = dividedigits(first, second)
    return str(answer)


def dividedigits(first, second):
    return first / second



@application.route("/api/multiplydigits", methods = ["POST"])
#Divide
def multiplydigits_api():
    data = request.get_json()

    first = float(data["first"])
    second = float(data["second"])

    answer = multiplydigits(first, second)
    return str(answer)


def multiplydigits(first, second):
    return first * second

if __name__=="__main__":
    application.run(port=5001)