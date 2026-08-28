var APP_DATA = {
  "scenes": [
    {
      "id": "0-vista-entrada-lote",
      "name": "Vista entrada lote",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1840,
      "initialViewParameters": {
        "yaw": 3.063370949911345,
        "pitch": 0.13745187856710572,
        "fov": 1.2362345868401194
      },
      "linkHotspots": [
        {
          "yaw": -2.1391776382311,
          "pitch": 0.17866655674144738,
          "rotation": 3.141592653589793,
          "target": "1-vista-nor-occidental"
        },
        {
          "yaw": 1.889998780049277,
          "pitch": 0.1317909760510112,
          "rotation": 3.141592653589793,
          "target": "2-vista-nor-oriental-"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 2.723371673348831,
          "pitch": -0.26788548580076643,
          "title": "Lote de 600mts",
          "text": "Se entrega con punto de energía instalado.<div>Lote totalmente plano.</div>"
        }
      ]
    },
    {
      "id": "1-vista-nor-occidental",
      "name": "Vista Nor-occidental",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1840,
      "initialViewParameters": {
        "yaw": -2.8957632631188357,
        "pitch": 0.07841522807605372,
        "fov": 1.2362345868401194
      },
      "linkHotspots": [
        {
          "yaw": 2.4942822463228644,
          "pitch": 0.034471396821771805,
          "rotation": 3.141592653589793,
          "target": "2-vista-nor-oriental-"
        },
        {
          "yaw": 1.5786725744724581,
          "pitch": 0.10871716099414286,
          "rotation": 0,
          "target": "0-vista-entrada-lote"
        },
        {
          "yaw": -2.0887644913833885,
          "pitch": 0.05154005763963099,
          "rotation": 3.141592653589793,
          "target": "4-vista-sur-occidental"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -3.056342419678712,
          "pitch": -0.4358923898900482,
          "title": "Dato de interés",
          "text": "Se entrega con estructura en perfileria metalica y pilotes en concreto."
        }
      ]
    },
    {
      "id": "2-vista-nor-oriental-",
      "name": "Vista Nor-oriental ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1840,
      "initialViewParameters": {
        "yaw": -1.3804605029756818,
        "pitch": 0.07483260210896248,
        "fov": 1.2362345868401194
      },
      "linkHotspots": [
        {
          "yaw": -1.9981261020952061,
          "pitch": 0.11109067069895318,
          "rotation": 0,
          "target": "3-vista-sur-oriental"
        },
        {
          "yaw": 0.889966025912047,
          "pitch": 0.11812007311779738,
          "rotation": 0,
          "target": "0-vista-entrada-lote"
        },
        {
          "yaw": -0.1237487915406632,
          "pitch": 0.09559440619551651,
          "rotation": 3.141592653589793,
          "target": "1-vista-nor-occidental"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-vista-sur-oriental",
      "name": "Vista sur oriental",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1840,
      "initialViewParameters": {
        "yaw": -2.454461572390846,
        "pitch": 0.008251907584998719,
        "fov": 1.2362345868401194
      },
      "linkHotspots": [
        {
          "yaw": -1.9641546200247966,
          "pitch": 0.01335538379472112,
          "rotation": 3.141592653589793,
          "target": "2-vista-nor-oriental-"
        },
        {
          "yaw": 2.937346346930422,
          "pitch": 0.17986820412210847,
          "rotation": 0,
          "target": "4-vista-sur-occidental"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-vista-sur-occidental",
      "name": "Vista sur occidental",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1840,
      "initialViewParameters": {
        "yaw": 1.3136977268874137,
        "pitch": 0.14068529196485713,
        "fov": 1.2362345868401194
      },
      "linkHotspots": [
        {
          "yaw": 0.6687412588144284,
          "pitch": 0.016577488941011964,
          "rotation": 3.141592653589793,
          "target": "1-vista-nor-occidental"
        },
        {
          "yaw": 3.0871436718928864,
          "pitch": 0.10976011673077934,
          "rotation": 3.141592653589793,
          "target": "3-vista-sur-oriental"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "VENTA LOTE PLANO 600 MTS - Riofrio Oriental – Sector San Isidro - TABIO",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": false
  }
};
