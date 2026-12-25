# deployment

## GET /deployment

Compter les raccordements actifs, les webphones, les numéros, ceux avec règle entrante et raccordement actif, et les règles sortantes. Ce contrôle de configuration ne teste pas les appels. · `deployment:read`

```json
{
  "summary": "Compter les raccordements actifs, les webphones, les numéros, ceux avec règle entrante et raccordement actif, et les règles sortantes. Ce contrôle de configuration ne teste pas les appels.",
  "x-scope": "deployment:read",
  "parameters": [],
  "responses": {
    "200": {
      "description": "Succès",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "properties": {
              "activeTrunks": {
                "type": "integer"
              },
              "activeWebphones": {
                "type": "integer"
              },
              "numbers": {
                "type": "integer"
              },
              "routedNumbers": {
                "type": "integer"
              },
              "outboundRules": {
                "type": "integer"
              }
            }
          }
        }
      }
    },
    "400": {
      "description": "Requête invalide",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "required": [
              "error"
            ],
            "properties": {
              "error": {
                "type": "string"
              }
            }
          }
        }
      }
    },
    "401": {
      "description": "Clé absente ou invalide",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "required": [
              "error"
            ],
            "properties": {
              "error": {
                "type": "string"
              }
            }
          }
        }
      }
    },
    "403": {
      "description": "Accès refusé",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "required": [
              "error"
            ],
            "properties": {
              "error": {
                "type": "string"
              }
            }
          }
        }
      }
    },
    "404": {
      "description": "Ressource introuvable",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "required": [
              "error"
            ],
            "properties": {
              "error": {
                "type": "string"
              }
            }
          }
        }
      }
    },
    "409": {
      "description": "Conflit de ressource ou limite atteinte",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "required": [
              "error"
            ],
            "properties": {
              "error": {
                "type": "string"
              }
            }
          }
        }
      }
    },
    "412": {
      "description": "La configuration a changé",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "required": [
              "error"
            ],
            "properties": {
              "error": {
                "type": "string"
              }
            }
          }
        }
      }
    },
    "413": {
      "description": "Fichier trop volumineux",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "required": [
              "error"
            ],
            "properties": {
              "error": {
                "type": "string"
              }
            }
          }
        }
      }
    },
    "422": {
      "description": "Valeur incompatible",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "required": [
              "error"
            ],
            "properties": {
              "error": {
                "type": "string"
              }
            }
          }
        }
      }
    },
    "428": {
      "description": "En-tête If-Match requis",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "required": [
              "error"
            ],
            "properties": {
              "error": {
                "type": "string"
              }
            }
          }
        }
      }
    },
    "429": {
      "description": "Limite de débit",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "required": [
              "error"
            ],
            "properties": {
              "error": {
                "type": "string"
              }
            }
          }
        }
      }
    },
    "502": {
      "description": "Téléphonie indisponible",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "required": [
              "error"
            ],
            "properties": {
              "error": {
                "type": "string"
              }
            }
          }
        }
      }
    },
    "503": {
      "description": "Service indisponible",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "required": [
              "error"
            ],
            "properties": {
              "error": {
                "type": "string"
              }
            }
          }
        }
      }
    }
  }
}
```
