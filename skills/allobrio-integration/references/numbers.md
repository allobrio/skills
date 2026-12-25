# numbers

## GET /numbers

Lister les numéros de l’entreprise. · `telephony:read`

```json
{
  "summary": "Lister les numéros de l’entreprise.",
  "x-scope": "telephony:read",
  "parameters": [
    {
      "name": "page",
      "in": "query",
      "schema": {
        "type": "integer",
        "minimum": 1,
        "default": 1
      }
    },
    {
      "name": "perPage",
      "in": "query",
      "schema": {
        "type": "integer",
        "minimum": 1,
        "maximum": 100,
        "default": 20
      }
    }
  ],
  "responses": {
    "200": {
      "description": "Succès",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "required": [
              "data",
              "meta",
              "links"
            ],
            "properties": {
              "data": {
                "type": "array",
                "items": {
                  "type": "object",
                  "properties": {
                    "number": {
                      "type": "string"
                    },
                    "name": {
                      "type": [
                        "string",
                        "null"
                      ]
                    }
                  }
                }
              },
              "meta": {
                "type": "object",
                "properties": {
                  "page": {
                    "type": "integer"
                  },
                  "perPage": {
                    "type": "integer"
                  },
                  "total": {
                    "type": "integer"
                  },
                  "totalPages": {
                    "type": "integer"
                  }
                }
              },
              "links": {
                "type": "object",
                "properties": {
                  "next": {
                    "type": [
                      "string",
                      "null"
                    ]
                  },
                  "previous": {
                    "type": [
                      "string",
                      "null"
                    ]
                  }
                }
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

## POST /numbers

Créer · numéro · `numbers:write`

```json
{
  "summary": "Créer · numéro",
  "x-scope": "numbers:write",
  "parameters": [],
  "requestBody": {
    "required": true,
    "content": {
      "application/json": {
        "schema": {
          "type": "object",
          "properties": {
            "number": {
              "type": "string",
              "pattern": "^[1-9]\\d{7,14}$"
            },
            "name": {
              "type": "string",
              "minLength": 1,
              "maxLength": 64
            },
            "operatorId": {
              "type": "string"
            }
          },
          "required": [
            "number",
            "name",
            "operatorId"
          ],
          "additionalProperties": false
        }
      }
    }
  },
  "responses": {
    "201": {
      "description": "Succès",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "properties": {
              "number": {
                "type": "string",
                "pattern": "^[1-9]\\d{7,14}$"
              },
              "name": {
                "type": "string",
                "minLength": 1,
                "maxLength": 64
              },
              "operatorId": {
                "type": "string"
              },
              "routeId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "targets": {
                "type": "object",
                "properties": {
                  "open": {
                    "oneOf": [
                      {
                        "type": "null"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "audioId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "audioId"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "extensionNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "extensionNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "groupNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "groupNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "number": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "number"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "gatewayId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "gatewayId"
                        ],
                        "additionalProperties": false
                      }
                    ]
                  },
                  "closed": {
                    "oneOf": [
                      {
                        "type": "null"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "audioId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "audioId"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "extensionNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "extensionNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "groupNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "groupNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "number": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "number"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "gatewayId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "gatewayId"
                        ],
                        "additionalProperties": false
                      }
                    ]
                  },
                  "anonymous": {
                    "oneOf": [
                      {
                        "type": "null"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "audioId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "audioId"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "extensionNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "extensionNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "groupNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "groupNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "number": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "number"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "gatewayId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "gatewayId"
                        ],
                        "additionalProperties": false
                      }
                    ]
                  }
                },
                "required": [
                  "open",
                  "closed",
                  "anonymous"
                ],
                "additionalProperties": false
              },
              "createdAt": {
                "type": "string"
              },
              "updatedAt": {
                "type": "string"
              }
            },
            "required": [],
            "additionalProperties": false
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

## GET /numbers/{numberId}

Consulter · numéro · `numbers:read`

```json
{
  "summary": "Consulter · numéro",
  "x-scope": "numbers:read",
  "parameters": [
    {
      "name": "numberId",
      "in": "path",
      "required": true,
      "schema": {
        "type": "string",
        "pattern": "^[1-9][0-9]{7,14}$"
      }
    }
  ],
  "responses": {
    "200": {
      "description": "Succès",
      "headers": {
        "ETag": {
          "schema": {
            "type": "string"
          }
        }
      },
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "properties": {
              "number": {
                "type": "string",
                "pattern": "^[1-9]\\d{7,14}$"
              },
              "name": {
                "type": "string",
                "minLength": 1,
                "maxLength": 64
              },
              "operatorId": {
                "type": "string"
              },
              "routeId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "targets": {
                "type": "object",
                "properties": {
                  "open": {
                    "oneOf": [
                      {
                        "type": "null"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "audioId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "audioId"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "extensionNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "extensionNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "groupNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "groupNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "number": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "number"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "gatewayId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "gatewayId"
                        ],
                        "additionalProperties": false
                      }
                    ]
                  },
                  "closed": {
                    "oneOf": [
                      {
                        "type": "null"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "audioId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "audioId"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "extensionNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "extensionNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "groupNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "groupNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "number": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "number"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "gatewayId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "gatewayId"
                        ],
                        "additionalProperties": false
                      }
                    ]
                  },
                  "anonymous": {
                    "oneOf": [
                      {
                        "type": "null"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "audioId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "audioId"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "extensionNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "extensionNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "groupNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "groupNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "number": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "number"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "gatewayId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "gatewayId"
                        ],
                        "additionalProperties": false
                      }
                    ]
                  }
                },
                "required": [
                  "open",
                  "closed",
                  "anonymous"
                ],
                "additionalProperties": false
              },
              "createdAt": {
                "type": "string"
              },
              "updatedAt": {
                "type": "string"
              }
            },
            "required": [],
            "additionalProperties": false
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

## PATCH /numbers/{numberId}

Modifier · numéro · `numbers:write`

```json
{
  "summary": "Modifier · numéro",
  "x-scope": "numbers:write",
  "parameters": [
    {
      "name": "numberId",
      "in": "path",
      "required": true,
      "schema": {
        "type": "string",
        "pattern": "^[1-9][0-9]{7,14}$"
      }
    },
    {
      "name": "If-Match",
      "in": "header",
      "required": false,
      "schema": {
        "type": "string"
      },
      "description": "ETag du GET de la ressource parente. Obligatoire aussi pour modifier les affectations via numbers."
    }
  ],
  "requestBody": {
    "required": true,
    "content": {
      "application/json": {
        "schema": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "minLength": 1,
              "maxLength": 64
            },
            "operatorId": {
              "type": "string"
            },
            "routeId": {
              "type": [
                "string",
                "null"
              ]
            },
            "targets": {
              "type": "object",
              "properties": {
                "open": {
                  "oneOf": [
                    {
                      "type": "null"
                    },
                    {
                      "type": "object",
                      "properties": {
                        "audioId": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "audioId"
                      ],
                      "additionalProperties": false
                    },
                    {
                      "type": "object",
                      "properties": {
                        "extensionNumber": {
                          "type": "integer"
                        }
                      },
                      "required": [
                        "extensionNumber"
                      ],
                      "additionalProperties": false
                    },
                    {
                      "type": "object",
                      "properties": {
                        "groupNumber": {
                          "type": "integer"
                        }
                      },
                      "required": [
                        "groupNumber"
                      ],
                      "additionalProperties": false
                    },
                    {
                      "type": "object",
                      "properties": {
                        "number": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "number"
                      ],
                      "additionalProperties": false
                    },
                    {
                      "type": "object",
                      "properties": {
                        "gatewayId": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "gatewayId"
                      ],
                      "additionalProperties": false
                    }
                  ]
                },
                "closed": {
                  "oneOf": [
                    {
                      "type": "null"
                    },
                    {
                      "type": "object",
                      "properties": {
                        "audioId": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "audioId"
                      ],
                      "additionalProperties": false
                    },
                    {
                      "type": "object",
                      "properties": {
                        "extensionNumber": {
                          "type": "integer"
                        }
                      },
                      "required": [
                        "extensionNumber"
                      ],
                      "additionalProperties": false
                    },
                    {
                      "type": "object",
                      "properties": {
                        "groupNumber": {
                          "type": "integer"
                        }
                      },
                      "required": [
                        "groupNumber"
                      ],
                      "additionalProperties": false
                    },
                    {
                      "type": "object",
                      "properties": {
                        "number": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "number"
                      ],
                      "additionalProperties": false
                    },
                    {
                      "type": "object",
                      "properties": {
                        "gatewayId": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "gatewayId"
                      ],
                      "additionalProperties": false
                    }
                  ]
                },
                "anonymous": {
                  "oneOf": [
                    {
                      "type": "null"
                    },
                    {
                      "type": "object",
                      "properties": {
                        "audioId": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "audioId"
                      ],
                      "additionalProperties": false
                    },
                    {
                      "type": "object",
                      "properties": {
                        "extensionNumber": {
                          "type": "integer"
                        }
                      },
                      "required": [
                        "extensionNumber"
                      ],
                      "additionalProperties": false
                    },
                    {
                      "type": "object",
                      "properties": {
                        "groupNumber": {
                          "type": "integer"
                        }
                      },
                      "required": [
                        "groupNumber"
                      ],
                      "additionalProperties": false
                    },
                    {
                      "type": "object",
                      "properties": {
                        "number": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "number"
                      ],
                      "additionalProperties": false
                    },
                    {
                      "type": "object",
                      "properties": {
                        "gatewayId": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "gatewayId"
                      ],
                      "additionalProperties": false
                    }
                  ]
                }
              },
              "required": [
                "open",
                "closed",
                "anonymous"
              ],
              "additionalProperties": false
            }
          },
          "required": [],
          "additionalProperties": false
        }
      }
    }
  },
  "responses": {
    "200": {
      "description": "Succès",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "properties": {
              "number": {
                "type": "string",
                "pattern": "^[1-9]\\d{7,14}$"
              },
              "name": {
                "type": "string",
                "minLength": 1,
                "maxLength": 64
              },
              "operatorId": {
                "type": "string"
              },
              "routeId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "targets": {
                "type": "object",
                "properties": {
                  "open": {
                    "oneOf": [
                      {
                        "type": "null"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "audioId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "audioId"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "extensionNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "extensionNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "groupNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "groupNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "number": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "number"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "gatewayId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "gatewayId"
                        ],
                        "additionalProperties": false
                      }
                    ]
                  },
                  "closed": {
                    "oneOf": [
                      {
                        "type": "null"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "audioId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "audioId"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "extensionNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "extensionNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "groupNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "groupNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "number": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "number"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "gatewayId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "gatewayId"
                        ],
                        "additionalProperties": false
                      }
                    ]
                  },
                  "anonymous": {
                    "oneOf": [
                      {
                        "type": "null"
                      },
                      {
                        "type": "object",
                        "properties": {
                          "audioId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "audioId"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "extensionNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "extensionNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "groupNumber": {
                            "type": "integer"
                          }
                        },
                        "required": [
                          "groupNumber"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "number": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "number"
                        ],
                        "additionalProperties": false
                      },
                      {
                        "type": "object",
                        "properties": {
                          "gatewayId": {
                            "type": "string"
                          }
                        },
                        "required": [
                          "gatewayId"
                        ],
                        "additionalProperties": false
                      }
                    ]
                  }
                },
                "required": [
                  "open",
                  "closed",
                  "anonymous"
                ],
                "additionalProperties": false
              },
              "createdAt": {
                "type": "string"
              },
              "updatedAt": {
                "type": "string"
              }
            },
            "required": [],
            "additionalProperties": false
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

## DELETE /numbers/{numberId}

Supprimer · numéro · `numbers:delete`

```json
{
  "summary": "Supprimer · numéro",
  "x-scope": "numbers:delete",
  "parameters": [
    {
      "name": "numberId",
      "in": "path",
      "required": true,
      "schema": {
        "type": "string",
        "pattern": "^[1-9][0-9]{7,14}$"
      }
    }
  ],
  "responses": {
    "200": {
      "description": "Succès",
      "content": {
        "application/json": {
          "schema": {
            "type": "object",
            "properties": {
              "deleted": {
                "const": true
              }
            },
            "required": [
              "deleted"
            ],
            "additionalProperties": false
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

## POST /numbers/batch

Ajouter plusieurs numéros · `numbers:write`

```json
{
  "summary": "Ajouter plusieurs numéros",
  "x-scope": "numbers:write",
  "parameters": [],
  "requestBody": {
    "required": true,
    "content": {
      "application/json": {
        "schema": {
          "type": "object",
          "properties": {
            "items": {
              "type": "array",
              "minItems": 1,
              "maxItems": 100,
              "items": {
                "type": "object",
                "properties": {
                  "number": {
                    "type": "string",
                    "pattern": "^[1-9]\\d{7,14}$"
                  },
                  "name": {
                    "type": "string",
                    "minLength": 1,
                    "maxLength": 64
                  },
                  "operatorId": {
                    "type": "string"
                  }
                },
                "required": [
                  "number",
                  "name",
                  "operatorId"
                ],
                "additionalProperties": false
              }
            }
          },
          "required": [
            "items"
          ],
          "additionalProperties": false
        }
      }
    }
  },
  "responses": {
    "201": {
      "description": "Succès",
      "content": {
        "application/json": {
          "schema": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "number": {
                  "type": "string",
                  "pattern": "^[1-9]\\d{7,14}$"
                },
                "name": {
                  "type": "string",
                  "minLength": 1,
                  "maxLength": 64
                },
                "operatorId": {
                  "type": "string"
                },
                "routeId": {
                  "type": [
                    "string",
                    "null"
                  ]
                },
                "targets": {
                  "type": "object",
                  "properties": {
                    "open": {
                      "oneOf": [
                        {
                          "type": "null"
                        },
                        {
                          "type": "object",
                          "properties": {
                            "audioId": {
                              "type": "string"
                            }
                          },
                          "required": [
                            "audioId"
                          ],
                          "additionalProperties": false
                        },
                        {
                          "type": "object",
                          "properties": {
                            "extensionNumber": {
                              "type": "integer"
                            }
                          },
                          "required": [
                            "extensionNumber"
                          ],
                          "additionalProperties": false
                        },
                        {
                          "type": "object",
                          "properties": {
                            "groupNumber": {
                              "type": "integer"
                            }
                          },
                          "required": [
                            "groupNumber"
                          ],
                          "additionalProperties": false
                        },
                        {
                          "type": "object",
                          "properties": {
                            "number": {
                              "type": "string"
                            }
                          },
                          "required": [
                            "number"
                          ],
                          "additionalProperties": false
                        },
                        {
                          "type": "object",
                          "properties": {
                            "gatewayId": {
                              "type": "string"
                            }
                          },
                          "required": [
                            "gatewayId"
                          ],
                          "additionalProperties": false
                        }
                      ]
                    },
                    "closed": {
                      "oneOf": [
                        {
                          "type": "null"
                        },
                        {
                          "type": "object",
                          "properties": {
                            "audioId": {
                              "type": "string"
                            }
                          },
                          "required": [
                            "audioId"
                          ],
                          "additionalProperties": false
                        },
                        {
                          "type": "object",
                          "properties": {
                            "extensionNumber": {
                              "type": "integer"
                            }
                          },
                          "required": [
                            "extensionNumber"
                          ],
                          "additionalProperties": false
                        },
                        {
                          "type": "object",
                          "properties": {
                            "groupNumber": {
                              "type": "integer"
                            }
                          },
                          "required": [
                            "groupNumber"
                          ],
                          "additionalProperties": false
                        },
                        {
                          "type": "object",
                          "properties": {
                            "number": {
                              "type": "string"
                            }
                          },
                          "required": [
                            "number"
                          ],
                          "additionalProperties": false
                        },
                        {
                          "type": "object",
                          "properties": {
                            "gatewayId": {
                              "type": "string"
                            }
                          },
                          "required": [
                            "gatewayId"
                          ],
                          "additionalProperties": false
                        }
                      ]
                    },
                    "anonymous": {
                      "oneOf": [
                        {
                          "type": "null"
                        },
                        {
                          "type": "object",
                          "properties": {
                            "audioId": {
                              "type": "string"
                            }
                          },
                          "required": [
                            "audioId"
                          ],
                          "additionalProperties": false
                        },
                        {
                          "type": "object",
                          "properties": {
                            "extensionNumber": {
                              "type": "integer"
                            }
                          },
                          "required": [
                            "extensionNumber"
                          ],
                          "additionalProperties": false
                        },
                        {
                          "type": "object",
                          "properties": {
                            "groupNumber": {
                              "type": "integer"
                            }
                          },
                          "required": [
                            "groupNumber"
                          ],
                          "additionalProperties": false
                        },
                        {
                          "type": "object",
                          "properties": {
                            "number": {
                              "type": "string"
                            }
                          },
                          "required": [
                            "number"
                          ],
                          "additionalProperties": false
                        },
                        {
                          "type": "object",
                          "properties": {
                            "gatewayId": {
                              "type": "string"
                            }
                          },
                          "required": [
                            "gatewayId"
                          ],
                          "additionalProperties": false
                        }
                      ]
                    }
                  },
                  "required": [
                    "open",
                    "closed",
                    "anonymous"
                  ],
                  "additionalProperties": false
                },
                "createdAt": {
                  "type": "string"
                },
                "updatedAt": {
                  "type": "string"
                }
              },
              "required": [],
              "additionalProperties": false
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
