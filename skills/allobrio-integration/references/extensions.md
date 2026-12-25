# extensions

## GET /extensions

Lister les postes et leurs lignes configurées. · `telephony:read`

```json
{
  "summary": "Lister les postes et leurs lignes configurées.",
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
                    "exten": {
                      "type": "integer"
                    },
                    "name": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "active": {
                      "type": "boolean"
                    },
                    "webphone": {
                      "type": "boolean"
                    },
                    "lines": {
                      "type": "array",
                      "items": {
                        "type": "string"
                      }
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

## POST /extensions

Créer un poste WebRTC actif avec un numéro attribué automatiquement. En cas de résultat incertain, vérifier la liste des postes avant tout nouvel essai. · `extensions:create`

```json
{
  "summary": "Créer un poste WebRTC actif avec un numéro attribué automatiquement. En cas de résultat incertain, vérifier la liste des postes avant tout nouvel essai.",
  "x-alternative-scope": "extensions:write",
  "description": "extensions:create accepte uniquement name. extensions:write autorise le schéma complet. Par défaut, le poste est actif et webphone.",
  "x-scope": "extensions:create",
  "parameters": [],
  "requestBody": {
    "required": true,
    "content": {
      "application/json": {
        "schema": {
          "type": "object",
          "properties": {
            "exten": {
              "type": "integer"
            },
            "name": {
              "type": [
                "string",
                "null"
              ],
              "maxLength": 64
            },
            "active": {
              "type": "boolean"
            },
            "webphone": {
              "type": "boolean"
            },
            "recording": {
              "type": "object",
              "properties": {
                "incoming": {
                  "type": "boolean"
                },
                "outgoing": {
                  "type": "boolean"
                },
                "internal": {
                  "type": "boolean"
                }
              },
              "required": [],
              "additionalProperties": false
            },
            "timeout": {
              "type": "integer",
              "minimum": 1,
              "maximum": 65535
            },
            "lines": {
              "type": "array",
              "maxItems": 3,
              "uniqueItems": true,
              "items": {
                "type": "string"
              }
            },
            "externalAction": {
              "oneOf": [
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "hangup"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "play_and_hangup"
                    },
                    "audioId": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "type",
                    "audioId"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "ring_post"
                    },
                    "extensionNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "extensionNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "ring_group"
                    },
                    "groupNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "groupNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "group_voicemail"
                    },
                    "groupNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "groupNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "forward"
                    },
                    "number": {
                      "type": "string",
                      "pattern": "^[1-9]\\d{7,14}$"
                    }
                  },
                  "required": [
                    "type",
                    "number"
                  ],
                  "additionalProperties": false
                }
              ]
            },
            "internalAction": {
              "oneOf": [
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "hangup"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "play_and_hangup"
                    },
                    "audioId": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "type",
                    "audioId"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "ring_post"
                    },
                    "extensionNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "extensionNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "ring_group"
                    },
                    "groupNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "groupNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "group_voicemail"
                    },
                    "groupNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "groupNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "forward"
                    },
                    "number": {
                      "type": "string",
                      "pattern": "^[1-9]\\d{7,14}$"
                    }
                  },
                  "required": [
                    "type",
                    "number"
                  ],
                  "additionalProperties": false
                }
              ]
            },
            "redirectAction": {
              "oneOf": [
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "hangup"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "play_and_hangup"
                    },
                    "audioId": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "type",
                    "audioId"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "ring_post"
                    },
                    "extensionNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "extensionNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "ring_group"
                    },
                    "groupNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "groupNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "group_voicemail"
                    },
                    "groupNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "groupNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "forward"
                    },
                    "number": {
                      "type": "string",
                      "pattern": "^[1-9]\\d{7,14}$"
                    }
                  },
                  "required": [
                    "type",
                    "number"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "null"
                }
              ]
            },
            "scheduleId": {
              "type": [
                "string",
                "null"
              ]
            },
            "securityProfileId": {
              "type": [
                "string",
                "null"
              ]
            },
            "storageIds": {
              "type": [
                "array",
                "null"
              ],
              "items": {
                "type": "string"
              }
            }
          },
          "required": [],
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
              "exten": {
                "type": "integer"
              },
              "name": {
                "type": [
                  "string",
                  "null"
                ],
                "maxLength": 64
              },
              "active": {
                "type": "boolean"
              },
              "webphone": {
                "type": "boolean"
              },
              "recording": {
                "type": "object",
                "properties": {
                  "incoming": {
                    "type": "boolean"
                  },
                  "outgoing": {
                    "type": "boolean"
                  },
                  "internal": {
                    "type": "boolean"
                  }
                },
                "required": [],
                "additionalProperties": false
              },
              "timeout": {
                "type": "integer",
                "minimum": 1,
                "maximum": 65535
              },
              "lines": {
                "type": "array",
                "maxItems": 3,
                "uniqueItems": true,
                "items": {
                  "type": "string"
                }
              },
              "externalAction": {
                "oneOf": [
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "hangup"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "play_and_hangup"
                      },
                      "audioId": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "type",
                      "audioId"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_post"
                      },
                      "extensionNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "extensionNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_group"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "group_voicemail"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "forward"
                      },
                      "number": {
                        "type": "string",
                        "pattern": "^[1-9]\\d{7,14}$"
                      }
                    },
                    "required": [
                      "type",
                      "number"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "voicemail"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  }
                ]
              },
              "internalAction": {
                "oneOf": [
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "hangup"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "play_and_hangup"
                      },
                      "audioId": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "type",
                      "audioId"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_post"
                      },
                      "extensionNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "extensionNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_group"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "group_voicemail"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "forward"
                      },
                      "number": {
                        "type": "string",
                        "pattern": "^[1-9]\\d{7,14}$"
                      }
                    },
                    "required": [
                      "type",
                      "number"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "voicemail"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  }
                ]
              },
              "redirectAction": {
                "oneOf": [
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "hangup"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "play_and_hangup"
                      },
                      "audioId": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "type",
                      "audioId"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_post"
                      },
                      "extensionNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "extensionNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_group"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "group_voicemail"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "forward"
                      },
                      "number": {
                        "type": "string",
                        "pattern": "^[1-9]\\d{7,14}$"
                      }
                    },
                    "required": [
                      "type",
                      "number"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "voicemail"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "null"
                  }
                ]
              },
              "scheduleId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "securityProfileId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "storageIds": {
                "type": [
                  "array",
                  "null"
                ],
                "items": {
                  "type": "string"
                }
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

## GET /extensions/{exten}

Consulter · poste · `extensions:read`

```json
{
  "summary": "Consulter · poste",
  "x-scope": "extensions:read",
  "parameters": [
    {
      "name": "exten",
      "in": "path",
      "required": true,
      "schema": {
        "type": "string",
        "pattern": "^(?:[1-7][0-9]{2}|[1-9][0-9]{3})$"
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
              "exten": {
                "type": "integer"
              },
              "name": {
                "type": [
                  "string",
                  "null"
                ],
                "maxLength": 64
              },
              "active": {
                "type": "boolean"
              },
              "webphone": {
                "type": "boolean"
              },
              "recording": {
                "type": "object",
                "properties": {
                  "incoming": {
                    "type": "boolean"
                  },
                  "outgoing": {
                    "type": "boolean"
                  },
                  "internal": {
                    "type": "boolean"
                  }
                },
                "required": [],
                "additionalProperties": false
              },
              "timeout": {
                "type": "integer",
                "minimum": 1,
                "maximum": 65535
              },
              "lines": {
                "type": "array",
                "maxItems": 3,
                "uniqueItems": true,
                "items": {
                  "type": "string"
                }
              },
              "externalAction": {
                "oneOf": [
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "hangup"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "play_and_hangup"
                      },
                      "audioId": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "type",
                      "audioId"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_post"
                      },
                      "extensionNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "extensionNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_group"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "group_voicemail"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "forward"
                      },
                      "number": {
                        "type": "string",
                        "pattern": "^[1-9]\\d{7,14}$"
                      }
                    },
                    "required": [
                      "type",
                      "number"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "voicemail"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  }
                ]
              },
              "internalAction": {
                "oneOf": [
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "hangup"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "play_and_hangup"
                      },
                      "audioId": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "type",
                      "audioId"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_post"
                      },
                      "extensionNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "extensionNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_group"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "group_voicemail"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "forward"
                      },
                      "number": {
                        "type": "string",
                        "pattern": "^[1-9]\\d{7,14}$"
                      }
                    },
                    "required": [
                      "type",
                      "number"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "voicemail"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  }
                ]
              },
              "redirectAction": {
                "oneOf": [
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "hangup"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "play_and_hangup"
                      },
                      "audioId": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "type",
                      "audioId"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_post"
                      },
                      "extensionNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "extensionNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_group"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "group_voicemail"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "forward"
                      },
                      "number": {
                        "type": "string",
                        "pattern": "^[1-9]\\d{7,14}$"
                      }
                    },
                    "required": [
                      "type",
                      "number"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "voicemail"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "null"
                  }
                ]
              },
              "scheduleId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "securityProfileId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "storageIds": {
                "type": [
                  "array",
                  "null"
                ],
                "items": {
                  "type": "string"
                }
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

## PATCH /extensions/{exten}

Modifier · poste · `extensions:write`

```json
{
  "summary": "Modifier · poste",
  "x-scope": "extensions:write",
  "parameters": [
    {
      "name": "exten",
      "in": "path",
      "required": true,
      "schema": {
        "type": "string",
        "pattern": "^(?:[1-7][0-9]{2}|[1-9][0-9]{3})$"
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
              "type": [
                "string",
                "null"
              ],
              "maxLength": 64
            },
            "active": {
              "type": "boolean"
            },
            "webphone": {
              "type": "boolean"
            },
            "recording": {
              "type": "object",
              "properties": {
                "incoming": {
                  "type": "boolean"
                },
                "outgoing": {
                  "type": "boolean"
                },
                "internal": {
                  "type": "boolean"
                }
              },
              "required": [],
              "additionalProperties": false
            },
            "timeout": {
              "type": "integer",
              "minimum": 1,
              "maximum": 65535
            },
            "lines": {
              "type": "array",
              "maxItems": 3,
              "uniqueItems": true,
              "items": {
                "type": "string"
              }
            },
            "externalAction": {
              "oneOf": [
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "hangup"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "play_and_hangup"
                    },
                    "audioId": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "type",
                    "audioId"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "ring_post"
                    },
                    "extensionNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "extensionNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "ring_group"
                    },
                    "groupNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "groupNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "group_voicemail"
                    },
                    "groupNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "groupNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "forward"
                    },
                    "number": {
                      "type": "string",
                      "pattern": "^[1-9]\\d{7,14}$"
                    }
                  },
                  "required": [
                    "type",
                    "number"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "voicemail"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "additionalProperties": false
                }
              ]
            },
            "internalAction": {
              "oneOf": [
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "hangup"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "play_and_hangup"
                    },
                    "audioId": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "type",
                    "audioId"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "ring_post"
                    },
                    "extensionNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "extensionNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "ring_group"
                    },
                    "groupNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "groupNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "group_voicemail"
                    },
                    "groupNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "groupNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "forward"
                    },
                    "number": {
                      "type": "string",
                      "pattern": "^[1-9]\\d{7,14}$"
                    }
                  },
                  "required": [
                    "type",
                    "number"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "voicemail"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "additionalProperties": false
                }
              ]
            },
            "redirectAction": {
              "oneOf": [
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "hangup"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "play_and_hangup"
                    },
                    "audioId": {
                      "type": "string"
                    }
                  },
                  "required": [
                    "type",
                    "audioId"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "ring_post"
                    },
                    "extensionNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "extensionNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "ring_group"
                    },
                    "groupNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "groupNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "group_voicemail"
                    },
                    "groupNumber": {
                      "type": "integer"
                    }
                  },
                  "required": [
                    "type",
                    "groupNumber"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "forward"
                    },
                    "number": {
                      "type": "string",
                      "pattern": "^[1-9]\\d{7,14}$"
                    }
                  },
                  "required": [
                    "type",
                    "number"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "object",
                  "properties": {
                    "type": {
                      "const": "voicemail"
                    }
                  },
                  "required": [
                    "type"
                  ],
                  "additionalProperties": false
                },
                {
                  "type": "null"
                }
              ]
            },
            "scheduleId": {
              "type": [
                "string",
                "null"
              ]
            },
            "securityProfileId": {
              "type": [
                "string",
                "null"
              ]
            },
            "storageIds": {
              "type": [
                "array",
                "null"
              ],
              "items": {
                "type": "string"
              }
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
              "exten": {
                "type": "integer"
              },
              "name": {
                "type": [
                  "string",
                  "null"
                ],
                "maxLength": 64
              },
              "active": {
                "type": "boolean"
              },
              "webphone": {
                "type": "boolean"
              },
              "recording": {
                "type": "object",
                "properties": {
                  "incoming": {
                    "type": "boolean"
                  },
                  "outgoing": {
                    "type": "boolean"
                  },
                  "internal": {
                    "type": "boolean"
                  }
                },
                "required": [],
                "additionalProperties": false
              },
              "timeout": {
                "type": "integer",
                "minimum": 1,
                "maximum": 65535
              },
              "lines": {
                "type": "array",
                "maxItems": 3,
                "uniqueItems": true,
                "items": {
                  "type": "string"
                }
              },
              "externalAction": {
                "oneOf": [
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "hangup"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "play_and_hangup"
                      },
                      "audioId": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "type",
                      "audioId"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_post"
                      },
                      "extensionNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "extensionNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_group"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "group_voicemail"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "forward"
                      },
                      "number": {
                        "type": "string",
                        "pattern": "^[1-9]\\d{7,14}$"
                      }
                    },
                    "required": [
                      "type",
                      "number"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "voicemail"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  }
                ]
              },
              "internalAction": {
                "oneOf": [
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "hangup"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "play_and_hangup"
                      },
                      "audioId": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "type",
                      "audioId"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_post"
                      },
                      "extensionNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "extensionNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_group"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "group_voicemail"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "forward"
                      },
                      "number": {
                        "type": "string",
                        "pattern": "^[1-9]\\d{7,14}$"
                      }
                    },
                    "required": [
                      "type",
                      "number"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "voicemail"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  }
                ]
              },
              "redirectAction": {
                "oneOf": [
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "hangup"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "play_and_hangup"
                      },
                      "audioId": {
                        "type": "string"
                      }
                    },
                    "required": [
                      "type",
                      "audioId"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_post"
                      },
                      "extensionNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "extensionNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "ring_group"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "group_voicemail"
                      },
                      "groupNumber": {
                        "type": "integer"
                      }
                    },
                    "required": [
                      "type",
                      "groupNumber"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "forward"
                      },
                      "number": {
                        "type": "string",
                        "pattern": "^[1-9]\\d{7,14}$"
                      }
                    },
                    "required": [
                      "type",
                      "number"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "object",
                    "properties": {
                      "type": {
                        "const": "voicemail"
                      }
                    },
                    "required": [
                      "type"
                    ],
                    "additionalProperties": false
                  },
                  {
                    "type": "null"
                  }
                ]
              },
              "scheduleId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "securityProfileId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "storageIds": {
                "type": [
                  "array",
                  "null"
                ],
                "items": {
                  "type": "string"
                }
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

## DELETE /extensions/{exten}

Supprimer · poste · `extensions:delete`

```json
{
  "summary": "Supprimer · poste",
  "x-scope": "extensions:delete",
  "parameters": [
    {
      "name": "exten",
      "in": "path",
      "required": true,
      "schema": {
        "type": "string",
        "pattern": "^(?:[1-7][0-9]{2}|[1-9][0-9]{3})$"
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

## POST /extensions/{exten}/credentials/rotate

Renouveler les accès SIP du poste · `extensions:rotate`

```json
{
  "summary": "Renouveler les accès SIP du poste",
  "x-scope": "extensions:rotate",
  "parameters": [
    {
      "name": "exten",
      "in": "path",
      "required": true,
      "schema": {
        "type": "string",
        "pattern": "^(?:[1-7][0-9]{2}|[1-9][0-9]{3})$"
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
              "exten": {
                "type": "integer"
              },
              "rotated": {
                "const": true
              }
            },
            "required": [
              "exten",
              "rotated"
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
