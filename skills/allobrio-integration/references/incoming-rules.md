# incoming-rules

## GET /incoming-rules

Liste · règle entrante · `routing:read`

```json
{
  "summary": "Liste · règle entrante",
  "x-scope": "routing:read",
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
                    "name": {
                      "type": "string",
                      "minLength": 1,
                      "maxLength": 64
                    },
                    "scheduleId": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "announcementId": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "musicId": {
                      "type": [
                        "string",
                        "null"
                      ]
                    },
                    "recording": {
                      "type": "boolean"
                    },
                    "actions": {
                      "type": "object",
                      "properties": {
                        "open": {
                          "type": "string",
                          "enum": [
                            "hangup",
                            "play_and_hangup",
                            "ring_post",
                            "ring_group",
                            "group_voicemail",
                            "forward",
                            "gateway"
                          ]
                        },
                        "closed": {
                          "type": "string",
                          "enum": [
                            "hangup",
                            "play_and_hangup",
                            "ring_post",
                            "ring_group",
                            "group_voicemail",
                            "forward",
                            "gateway"
                          ]
                        },
                        "anonymous": {
                          "type": "string",
                          "enum": [
                            "hangup",
                            "play_and_hangup",
                            "ring_post",
                            "ring_group",
                            "group_voicemail",
                            "forward",
                            "gateway",
                            "normal"
                          ]
                        }
                      },
                      "required": [
                        "open"
                      ],
                      "additionalProperties": false
                    },
                    "createdAt": {
                      "type": "string"
                    },
                    "updatedAt": {
                      "type": "string"
                    },
                    "id": {
                      "type": "string"
                    }
                  },
                  "required": [],
                  "additionalProperties": false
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

## POST /incoming-rules

Créer · règle entrante · `routing:write`

```json
{
  "summary": "Créer · règle entrante",
  "x-scope": "routing:write",
  "parameters": [],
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
            "scheduleId": {
              "type": [
                "string",
                "null"
              ]
            },
            "announcementId": {
              "type": [
                "string",
                "null"
              ]
            },
            "musicId": {
              "type": [
                "string",
                "null"
              ]
            },
            "recording": {
              "type": "boolean"
            },
            "actions": {
              "type": "object",
              "properties": {
                "open": {
                  "type": "string",
                  "enum": [
                    "hangup",
                    "play_and_hangup",
                    "ring_post",
                    "ring_group",
                    "group_voicemail",
                    "forward",
                    "gateway"
                  ]
                },
                "closed": {
                  "type": "string",
                  "enum": [
                    "hangup",
                    "play_and_hangup",
                    "ring_post",
                    "ring_group",
                    "group_voicemail",
                    "forward",
                    "gateway"
                  ]
                },
                "anonymous": {
                  "type": "string",
                  "enum": [
                    "hangup",
                    "play_and_hangup",
                    "ring_post",
                    "ring_group",
                    "group_voicemail",
                    "forward",
                    "gateway",
                    "normal"
                  ]
                }
              },
              "required": [
                "open"
              ],
              "additionalProperties": false
            }
          },
          "required": [
            "name",
            "actions"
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
              "name": {
                "type": "string",
                "minLength": 1,
                "maxLength": 64
              },
              "scheduleId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "announcementId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "musicId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "recording": {
                "type": "boolean"
              },
              "actions": {
                "type": "object",
                "properties": {
                  "open": {
                    "type": "string",
                    "enum": [
                      "hangup",
                      "play_and_hangup",
                      "ring_post",
                      "ring_group",
                      "group_voicemail",
                      "forward",
                      "gateway"
                    ]
                  },
                  "closed": {
                    "type": "string",
                    "enum": [
                      "hangup",
                      "play_and_hangup",
                      "ring_post",
                      "ring_group",
                      "group_voicemail",
                      "forward",
                      "gateway"
                    ]
                  },
                  "anonymous": {
                    "type": "string",
                    "enum": [
                      "hangup",
                      "play_and_hangup",
                      "ring_post",
                      "ring_group",
                      "group_voicemail",
                      "forward",
                      "gateway",
                      "normal"
                    ]
                  }
                },
                "required": [
                  "open"
                ],
                "additionalProperties": false
              },
              "createdAt": {
                "type": "string"
              },
              "updatedAt": {
                "type": "string"
              },
              "id": {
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

## GET /incoming-rules/{ruleId}

Consulter · règle entrante · `routing:read`

```json
{
  "summary": "Consulter · règle entrante",
  "x-scope": "routing:read",
  "parameters": [
    {
      "name": "ruleId",
      "in": "path",
      "required": true,
      "schema": {
        "type": "string",
        "pattern": "^[a-z][a-f0-9]{31}$"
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
              "name": {
                "type": "string",
                "minLength": 1,
                "maxLength": 64
              },
              "scheduleId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "announcementId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "musicId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "recording": {
                "type": "boolean"
              },
              "actions": {
                "type": "object",
                "properties": {
                  "open": {
                    "type": "string",
                    "enum": [
                      "hangup",
                      "play_and_hangup",
                      "ring_post",
                      "ring_group",
                      "group_voicemail",
                      "forward",
                      "gateway"
                    ]
                  },
                  "closed": {
                    "type": "string",
                    "enum": [
                      "hangup",
                      "play_and_hangup",
                      "ring_post",
                      "ring_group",
                      "group_voicemail",
                      "forward",
                      "gateway"
                    ]
                  },
                  "anonymous": {
                    "type": "string",
                    "enum": [
                      "hangup",
                      "play_and_hangup",
                      "ring_post",
                      "ring_group",
                      "group_voicemail",
                      "forward",
                      "gateway",
                      "normal"
                    ]
                  }
                },
                "required": [
                  "open"
                ],
                "additionalProperties": false
              },
              "createdAt": {
                "type": "string"
              },
              "updatedAt": {
                "type": "string"
              },
              "id": {
                "type": "string"
              },
              "assignments": {
                "type": "object",
                "properties": {
                  "numbers": {
                    "type": "array",
                    "maxItems": 1000,
                    "items": {
                      "type": "object",
                      "properties": {
                        "numberId": {
                          "type": "string"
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
                      "required": [
                        "numberId",
                        "targets"
                      ],
                      "additionalProperties": false
                    }
                  }
                },
                "required": [
                  "numbers"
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

## PATCH /incoming-rules/{ruleId}

Modifier · règle entrante · `routing:write`

```json
{
  "summary": "Modifier · règle entrante",
  "x-scope": "routing:write",
  "parameters": [
    {
      "name": "ruleId",
      "in": "path",
      "required": true,
      "schema": {
        "type": "string",
        "pattern": "^[a-z][a-f0-9]{31}$"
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
            "scheduleId": {
              "type": [
                "string",
                "null"
              ]
            },
            "announcementId": {
              "type": [
                "string",
                "null"
              ]
            },
            "musicId": {
              "type": [
                "string",
                "null"
              ]
            },
            "recording": {
              "type": "boolean"
            },
            "actions": {
              "type": "object",
              "properties": {
                "open": {
                  "type": "string",
                  "enum": [
                    "hangup",
                    "play_and_hangup",
                    "ring_post",
                    "ring_group",
                    "group_voicemail",
                    "forward",
                    "gateway"
                  ]
                },
                "closed": {
                  "type": "string",
                  "enum": [
                    "hangup",
                    "play_and_hangup",
                    "ring_post",
                    "ring_group",
                    "group_voicemail",
                    "forward",
                    "gateway"
                  ]
                },
                "anonymous": {
                  "type": "string",
                  "enum": [
                    "hangup",
                    "play_and_hangup",
                    "ring_post",
                    "ring_group",
                    "group_voicemail",
                    "forward",
                    "gateway",
                    "normal"
                  ]
                }
              },
              "required": [],
              "additionalProperties": false
            },
            "numbers": {
              "type": "array",
              "maxItems": 1000,
              "items": {
                "type": "object",
                "properties": {
                  "numberId": {
                    "type": "string"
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
                "required": [
                  "numberId",
                  "targets"
                ],
                "additionalProperties": false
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
              "name": {
                "type": "string",
                "minLength": 1,
                "maxLength": 64
              },
              "scheduleId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "announcementId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "musicId": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "recording": {
                "type": "boolean"
              },
              "actions": {
                "type": "object",
                "properties": {
                  "open": {
                    "type": "string",
                    "enum": [
                      "hangup",
                      "play_and_hangup",
                      "ring_post",
                      "ring_group",
                      "group_voicemail",
                      "forward",
                      "gateway"
                    ]
                  },
                  "closed": {
                    "type": "string",
                    "enum": [
                      "hangup",
                      "play_and_hangup",
                      "ring_post",
                      "ring_group",
                      "group_voicemail",
                      "forward",
                      "gateway"
                    ]
                  },
                  "anonymous": {
                    "type": "string",
                    "enum": [
                      "hangup",
                      "play_and_hangup",
                      "ring_post",
                      "ring_group",
                      "group_voicemail",
                      "forward",
                      "gateway",
                      "normal"
                    ]
                  }
                },
                "required": [
                  "open"
                ],
                "additionalProperties": false
              },
              "createdAt": {
                "type": "string"
              },
              "updatedAt": {
                "type": "string"
              },
              "id": {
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

## DELETE /incoming-rules/{ruleId}

Supprimer · règle entrante · `routing:delete`

```json
{
  "summary": "Supprimer · règle entrante",
  "x-scope": "routing:delete",
  "parameters": [
    {
      "name": "ruleId",
      "in": "path",
      "required": true,
      "schema": {
        "type": "string",
        "pattern": "^[a-z][a-f0-9]{31}$"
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

## PUT /incoming-rules/{ruleId}/assignments

Remplacer les destinations par numéro · `routing:write`

```json
{
  "summary": "Remplacer les destinations par numéro",
  "x-scope": "routing:write",
  "parameters": [
    {
      "name": "ruleId",
      "in": "path",
      "required": true,
      "schema": {
        "type": "string",
        "pattern": "^[a-z][a-f0-9]{31}$"
      }
    },
    {
      "name": "If-Match",
      "in": "header",
      "required": true,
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
            "numbers": {
              "type": "array",
              "maxItems": 1000,
              "items": {
                "type": "object",
                "properties": {
                  "numberId": {
                    "type": "string"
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
                "required": [
                  "numberId",
                  "targets"
                ],
                "additionalProperties": false
              }
            }
          },
          "required": [
            "numbers"
          ],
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
              "numbers": {
                "type": "array",
                "maxItems": 1000,
                "items": {
                  "type": "object",
                  "properties": {
                    "numberId": {
                      "type": "string"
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
                  "required": [
                    "numberId",
                    "targets"
                  ],
                  "additionalProperties": false
                }
              }
            },
            "required": [
              "numbers"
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
