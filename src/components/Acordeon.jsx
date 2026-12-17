import React from 'react';

// eslint-disable-next-line arrow-body-style
const Acordeon = () => {
  return (
    <div className=" container transparencia" style={{ maxWidth: '720px' }}>
      <div className="accordion" id="accordionPanelsStayOpenExample">
        <div className="accordion-item">
          <h2 className="accordion-header" id="panelsStayOpen-headingOne">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#panelsStayOpen-collapseOne"
              aria-expanded="false"
              aria-controls="panelsStayOpen-collapseOne"
            >
              1. Información de la entidad
            </button>
          </h2>
          <div
            id="panelsStayOpen-collapseOne"
            className="accordion-collapse collapse "
            aria-labelledby="panelsStayOpen-headingOne"
          >
            <div className="accordion-body">
              <div className="accordion-item">
                <h2
                  className="accordion-header"
                  id="panelsStayOpen-headingOneOne"
                >
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseOneOne"
                    aria-expanded="false"
                    aria-controls="panelsStayOpen-collapseOneOne"
                  >
                    1.1 Misión, visión, funciones y deberes
                  </button>
                </h2>
                <div
                  id="panelsStayOpen-collapseOneOne"
                  className="accordion-collapse collapse"
                  aria-labelledby="panelsStayOpen-headingOneOne"
                >
                  <div className="accordion-body">
                    <div className="list-group">
                      <a
                        href="https://apiwebtm.com/uploads/MISION_VISION_d441bce90a.pdf"
                        className="list-group-item list-group-item-action"
                        aria-current="true"
                        target="_blank"
                        rel="noreferrer"
                      >
                        1.1.1 Misión y visión
                      </a>

                      <li className="list-group-item list-group-item-action ">
                        1.1.2 Funciones y deberes
                        <div className="list-group">
                          <a
                            href="https://apiwebtm.com/uploads/Funciones_y_Deberes_TM_S_A_S_4d82095412.pdf"
                            className="list-group-item list-group-item-action"
                            aria-current="true"
                            target="_blank"
                            rel="noreferrer"
                          >
                            Funciones y deberes
                          </a>
                          <a
                            href="https://apiwebtm.com/uploads/MANUAL_DE_FUNCIONES_TRANSMETRO_V9_1_1_10d6f220ee.pdf"
                            className="list-group-item list-group-item-action "
                            target="_blank"
                            rel="noreferrer"
                          >
                            Manual de Funciones V9 - Res. 168-2025
                          </a>{' '}
                        </div>
                      </li>
                      <li className="list-group-item list-group-item-action ">
                        1.1.3 Resoluciones
                        <div className="list-group">
                          <a
                            href="https://apiwebtm.com/uploads/Resolucion_031_2023_Compensacion_Laboral_Semana_Santa_8cd0fe54b7_23e56610a4.pdf"
                            className="list-group-item list-group-item-action "
                            target="_blank"
                            rel="noreferrer"
                          >
                            Resolucion Laboral Semana Santa
                          </a>
                          <a
                            href="https://apiwebtm.com/uploads/Reglamento_Interno_a98b9d5de0.pdf"
                            className="list-group-item list-group-item-action "
                            target="_blank"
                            rel="noreferrer"
                          >
                            Reglamento Interno de Trabajo
                          </a>
                           <a
                            href="https://apiwebtm.com/uploads/Resolucion_141_1_5b6ea09db0.pdf"
                            className="list-group-item list-group-item-action "
                            target="_blank"
                            rel="noreferrer"
                          >
                            Resolución 141 2026
                          </a>
                          <a
                            href="https://apiwebtm.com/uploads/Reglamento_1_0771d9df7d.pdf"
                            className="list-group-item list-group-item-action "
                            target="_blank"
                            rel="noreferrer"
                          >
                            Reglamento 2026
                          </a>
                          <a
                            href="https://apiwebtm.com/uploads/Memorando_7dc25a6702.pdf"
                            className="list-group-item list-group-item-action "
                            target="_blank"
                            rel="noreferrer"
                          >
                            Memorando 2026
                          </a>
                          {' '}
                        </div>
                        
                      </li>
                       
                    </div>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2
                  className="accordion-header"
                  id="panelsStayOpen-headingOneTwo"
                >
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseOneTwo"
                    aria-expanded="false"
                    aria-controls="panelsStayOpen-collapseOneTwo"
                  >
                    1.2 Estructura orgánica
                  </button>
                </h2>
                <div
                  id="panelsStayOpen-collapseOneTwo"
                  className="accordion-collapse collapse"
                  aria-labelledby="panelsStayOpen-headingOneTwo"
                >
                  <div className="accordion-body">
                    <div className="list-group">
                      <a
                        href="https://apiwebtm.com/uploads/Organigrama_TM_3c82f936b9.pdf"
                        className="list-group-item list-group-item-action"
                        aria-current="true"
                        target="_blank"
                        rel="noreferrer"
                      >
                        1.2.1 Organigrama
                      </a>
                      <a
                        href="https://apiwebtm.com/uploads/LISTADO_DE_DIRECTIVOS_2_6c8da5b5e2.pdf"
                        className="list-group-item list-group-item-action"
                        aria-current="true"
                        target="_blank"
                        rel="noreferrer"
                      >
                        1.2.2 Listado de Directivos 2024
                      </a>
                      <a
                        href="https://apiwebtm.com/uploads/Directivos_TMO_2025_3da6109876.pdf"
                        className="list-group-item list-group-item-action"
                        aria-current="true"
                        target="_blank"
                        rel="noreferrer"
                      >
                        1.2.3 Listado de Directivos 2025
                      </a>
                       <a
                        href="https://apiwebtm.com/uploads/Directorio_Directivos_2026_1_599d99a7a0.pdf"
                        className="list-group-item list-group-item-action"
                        aria-current="true"
                        target="_blank"
                        rel="noreferrer"
                      >
                        1.2.4 Listado de Directivos 2026
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2
                  className="accordion-header"
                  id="panelsStayOpen-headingOneThree"
                >
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseOneThree"
                    aria-expanded="false"
                    aria-controls="panelsStayOpen-collapseOneThree"
                  >
                    1.3 Mapas y Cartas descriptivas de los procesos
                  </button>
                </h2>
                <div
                  id="panelsStayOpen-collapseOneThree"
                  className="accordion-collapse collapse"
                  aria-labelledby="panelsStayOpen-headingOOneThree"
                >
                  <div className="accordion-body">
                    <div className="list-group">
                      <a
                        href="https://apiwebtm.com/uploads/MAPA_DE_PROCESOS_ACTUALIZADO_fa1020e86a.jpeg"
                        className="list-group-item list-group-item-action"
                        aria-current="true"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Mapa de procesos de Transmetro
                      </a>

                      <li className="list-group-item list-group-item-action ">
                        2026
                        <div className="list-group">
                          <a
                            href="https://apiwebtm.com/uploads/MAPA_DE_PROCESOS_TRANSMETRO_page_0001_f28c354dc1.pdf"
                            className="list-group-item list-group-item-action "
                            target="_blank"
                            rel="noreferrer"
                          >
                             Mapa de procesos de Transmetro
                          </a>
                        </div>
                      </li>
                      {/* <li className="list-group-item list-group-item-action ">
                        1.3.2 Procesos y procedimientos
                        <div className="list-group">
                          <a
                            href="https://apiwebtm.com/uploads/CA_MA_001_MANUAL_DE_ATENCION_AL_CIUDADANO_76533f9592.pdf"
                            className="list-group-item list-group-item-action "
                            target="_blank"
                            rel="noreferrer"
                          >
                            Manual de Atención al Ciudadano
                          </a>
                          <a
                            href="https://apiwebtm.com/uploads/Manual_del_Usuario_Vigente_Diciembre_23_2016_bc7d9a1965.pdf"
                            className="list-group-item list-group-item-action "
                            target="_blank"
                            rel="noreferrer"
                          >
                            Manual del usuario
                          </a>{' '}
                        </div>
                      </li> */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2
                  className="accordion-header"
                  id="panelsStayOpen-headingOneFour"
                >
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseOneFour"
                    aria-expanded="false"
                    aria-controls="panelsStayOpen-collapseOneFour"
                  >
                    1.4 Directorio institucional incluyendo sedes
                  </button>
                </h2>
                <div
                  id="panelsStayOpen-collapseOneFour"
                  className="accordion-collapse collapse"
                  aria-labelledby="panelsStayOpen-headingOneFour"
                >
                  <div className="accordion-body">
                    <div className="list-group">
                      <a
                        href="https://apiwebtm.com/uploads/Directorio_Institucional_incluyendo_oficinas_y_dependencias_V2_468ec75208.pdf"
                        className="list-group-item list-group-item-action"
                        aria-current="true"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Directorio institucional incluyendo sedes
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="accordion-item">
                <h2
                  className="accordion-header"
                  id="panelsStayOpen-headingOnefive"
                >
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseOnefive"
                    aria-expanded="false"
                    aria-controls="panelsStayOpen-collapseOnefive"
                  >
                    1.5 Directorio de servidores públicos, empleados y
                    contratistas
                  </button>
                </h2>
                <div
                  id="panelsStayOpen-collapseOnefive"
                  className="accordion-collapse collapse"
                  aria-labelledby="panelsStayOpen-headingOnefive"
                >
                  <div className="accordion-body">
                    <div className="list-group">
                      <li className="list-group-item list-group-item-action ">
                        2023
                        <div className="list-group">
                          <a
                            href="https://apiwebtm.com/uploads/Directorio_de_funcionarios_Transmetro_2023_e8b7102319.pdf"
                            className="list-group-item list-group-item-action"
                            aria-current="true"
                            target="_blank"
                            rel="noreferrer"
                          >
                            Directorio de funcionarios - Transmetro 2023
                          </a>
                          <a
                            href="https://apiwebtm.com/uploads/Directorio_de_contratista_Transmetro_2023_7ebb5adfb3.pdf"
                            className="list-group-item list-group-item-action"
                            aria-current="true"
                            target="_blank"
                            rel="noreferrer"
                          >
                            Directorio de contratista - Transmetro 2023
                          </a>
                          <a
                            href="https://apiwebtm.com/uploads/Escala_salarial_Transmetro_2023_e0775769dd.pdf"
                            className="list-group-item list-group-item-action"
                            aria-current="true"
                            target="_blank"
                            rel="noreferrer"
                          >
                            Escala salarial - Transmetro 2023
                          </a>
                        </div>
                      </li>

                      <li className="list-group-item list-group-item-action ">
                        2024
                        <div className="list-group">
                          <a
                            href="https://apiwebtm.com/uploads/Directorio_Funcionarios_5aa46b8bb9.pdf"
                            className="list-group-item list-group-item-action"
                            aria-current="true"
                            target="_blank"
                            rel="noreferrer"
                          >
                            Directorio funcionarios - Transmetro 2024
                          </a>
                          <a
                            href="https://apiwebtm.com/uploads/Directorio_Contratistas_Transmetro_2024_8130ce9a0d.pdf"
                            className="list-group-item list-group-item-action"
                            aria-current="true"
                            target="_blank"
                            rel="noreferrer"
                          >
                            Directorio Contratistas - Transmetro 2024
                          </a>
                          <a
                            href="https://apiwebtm.com/uploads/Escala_salarial_Transmetro_2024_dade60d07c.pdf"
                            className="list-group-item list-group-item-action"
                            aria-current="true"
                            target="_blank"
                            rel="noreferrer"
                          >
                            Escala salarial - Transmetro 2024
                          </a>
                        </div>
                      </li>

                      <li className="list-group-item list-group-item-action ">
                        2025
                        <div className="list-group">
                          <a
                            href="https://apiwebtm.com/uploads/Directorio_funcionarios_TM_2025_a06266bd81.pdf"
                            className="list-group-item list-group-item-action "
                            target="_blank"
                            rel="noreferrer"
                          >
                            Directorio de funcionarios - Transmetro 2025
                          </a>
                          <a
                            href="https://apiwebtm.com/uploads/Directorio_de_contratistas_Transmetro_05_2025_858ce66267.pdf"
                            className="list-group-item list-group-item-action "
                            target="_blank"
                            rel="noreferrer"
                          >
                            Directorio de contratistas - Transmetro 05-2025
                          </a>
                          <a
                            href="https://apiwebtm.com/uploads/Directorio_funcionarios_Transmetro_2025_actualizacion_17f00506d9.pdf"
                            className="list-group-item list-group-item-action "
                            target="_blank"
                            rel="noreferrer"
                          >
                            Directorio funcionarios -Transmetro 2025
                            (Actualización)
                          </a>
                          <a
                            href="https://apiwebtm.com/uploads/Escala_salarial_Transmetro_2025_b8fafcc336.pdf"
                            className="list-group-item list-group-item-action "
                            target="_blank"
                            rel="noreferrer"
                          >
                            Escala salarial- Transmetro 2025
                          </a>
                          <a
                            href="https://apiwebtm.com/uploads/Directorio_funcionarios_2_TMO_2025_4a49f24b98.pdf"
                            className="list-group-item list-group-item-action "
                            target="_blank"
                            rel="noreferrer"
                          >
                            Directorio funcionarios 2 -TMO 2025
                          </a>
                          <a
                            href="https://apiwebtm.com/uploads/Directorio_funcionarios_3_TMO_sept_2025_fbe8e2b566.pdf"
                            className="list-group-item list-group-item-action "
                            target="_blank"
                            rel="noreferrer"
                          >
                            Directorio funcionarios 3 TMO sept 2025
                          </a>
                        </div>
                      </li>
                      <li className="list-group-item list-group-item-action ">
                        2026
                        <div className="list-group">
                          <a
                            href="https://apiwebtm.com/uploads/Directorio_funcionarios_y_escala_salarial_2026_1_ca8579ae25.pdf"
                            className="list-group-item list-group-item-action"
                            aria-current="true"
                            target="_blank"
                            rel="noreferrer"
                          >
                            Directorio funcionarios y escala salarial 2026

                          </a>
                           <a
                            href="https://apiwebtm.com/uploads/DIRECTORIO_CONTRATISTAS_2026_564c0e56ac.pdf"
                            className="list-group-item list-group-item-action"
                            aria-current="true"
                            target="_blank"
                            rel="noreferrer"
                          >
                            Directorio Contratistas

                          </a>

                        </div>
                      </li>
                    </div>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2
                  className="accordion-header"
                  id="panelsStayOpen-headingOneSix"
                >
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseOneSix"
                    aria-expanded="false"
                    aria-controls="panelsStayOpen-collapseOneSix"
                  >
                    1.6 Directorio de entidades
                  </button>
                </h2>
                <div
                  id="panelsStayOpen-collapseOneSix"
                  className="accordion-collapse collapse"
                  aria-labelledby="panelsStayOpen-headingOneSix"
                >
                  <div className="accordion-body">
                    <div className="list-group">
                      <a
                        href="https://apiwebtm.com/uploads/1_6_Directorio_de_entidades_sector_Transporte_caf22c39f6.pdf"
                        className="list-group-item list-group-item-action"
                        aria-current="true"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Directorio de entidades
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2
                  className="accordion-header"
                  id="panelsStayOpen-headingOneSeven"
                >
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseOneSeven"
                    aria-expanded="false"
                    aria-controls="panelsStayOpen-collapseOneSeven"
                  >
                    1.7 Directorio de agremiaciones
                  </button>
                </h2>
                <div
                  id="panelsStayOpen-collapseOneSeven"
                  className="accordion-collapse collapse"
                  aria-labelledby="panelsStayOpen-headingOneSeven"
                >
                  <div className="accordion-body">
                    <div className="list-group">
                      <a
                        href="https://www.camarabaq.org.co/"
                        className="list-group-item list-group-item-action"
                        aria-current="true"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <picture>
                          <img
                            src="https://apiwebtm.com/uploads/camara_3d81c2a1d0.png"
                            className="gobiIcon_Pres "
                            alt="Icono Transmetro"
                            style={{ marginBottom: '30px' }}
                          />
                        </picture>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2
                  className="accordion-header"
                  id="panelsStayOpen-headingOneSix"
                >
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseOneEight"
                    aria-expanded="false"
                    aria-controls="panelsStayOpen-collapseOneEight"
                  >
                    1.8 Servicio al público, normas, formularios y protocolos de
                    atención
                  </button>
                </h2>
                <div
                  id="panelsStayOpen-collapseOneEight"
                  className="accordion-collapse collapse"
                  aria-labelledby="panelsStayOpen-headingOneEight"
                >
                  <div className="accordion-body">
                    <div className="list-group">
                      <a
                        href="https://apiwebtm.com/uploads/Carta_de_trato_digno_bbb1791e82.pdf"
                        className="list-group-item list-group-item-action"
                        aria-current="true"
                        target="_blank"
                        rel="noreferrer"
                      >
                        1.8.1 Servicio al público, normas, formularios
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2
                  className="accordion-header"
                  id="panelsStayOpen-headingOneNine"
                >
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseOneNine"
                    aria-expanded="false"
                    aria-controls="panelsStayOpen-collapseOneNine"
                  >
                    1.9 Procedimientos que se siguen para tomar decisiones
                  </button>
                </h2>
                <div
                  id="panelsStayOpen-collapseOneNine"
                  className="accordion-collapse collapse"
                  aria-labelledby="panelsStayOpen-headingOneNine"
                >
                  <div className="accordion-body">
                    <div className="list-group">
                      <a
                        href="https://apiwebtm.com/uploads/CA_MA_001_MANUAL_DE_ATENCION_AL_CIUDADANO_76533f9592.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        1.9.1 Manual de Atención al Ciudadano
                      </a>
                      <a
                        href="https://apiwebtm.com/uploads/Manual_del_Usuario_Vigente_Diciembre_23_2016_bc7d9a1965.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        1.9.2 Manual del usuario
                      </a>{' '}
                    </div>
                  </div>
                </div>
              </div>

              <div className="accordion-item">
                <h2
                  className="accordion-header"
                  id="panelsStayOpen-headingOneOneThree"
                >
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseOneOneCero"
                    aria-expanded="false"
                    aria-controls="panelsStayOpen-collapseOneOneCero"
                  >
                    1.10 Mecanismo de presentación directa de solicitudes
                  </button>
                </h2>
                <div
                  id="panelsStayOpen-collapseOneOneCero"
                  className="accordion-collapse collapse"
                  aria-labelledby="panelsStayOpen-headingOneOneCero"
                >
                  <div className="accordion-body">
                    <div className="list-group">
                      <a
                        href="https://transmetro.netsaia.com/ws/pqr/index.html"
                        className="list-group-item list-group-item-action"
                        aria-current="true"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Crear o Consultar PQRSDF
                      </a>
                      <a
                        href="https://apiwebtm.com/uploads/Resolucion_Costos_de_reproduccion_TM_1_d8c08f17db.pdf"
                        className="list-group-item list-group-item-action"
                        aria-current="true"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Costos de Reproducción
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2
                  className="accordion-header"
                  id="panelsStayOpen-headingOneEleven"
                >
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseOneEleven"
                    aria-expanded="false"
                    aria-controls="panelsStayOpen-collapseOneEleven"
                  >
                    1.11 Calendario de actividades y eventos
                  </button>
                </h2>
                <div
                  id="panelsStayOpen-collapseOneEleven"
                  className="accordion-collapse collapse"
                  aria-labelledby="panelsStayOpen-headingOneEleven"
                >
                  <div className="accordion-body">
                    <div className="list-group">
                      <li className="list-group-item list-group-item-action ">
                        <div className="list-group">
                          <a
                            href="/#Eventos"
                            className="list-group-item list-group-item-action"
                            aria-current="true"
                            rel="noreferrer"
                          >
                            Eventos
                          </a>
                        </div>
                      </li>
                    </div>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2
                  className="accordion-header"
                  id="panelsStayOpen-headingOneTwelve"
                >
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseOneTwelve"
                    aria-expanded="false"
                    aria-controls="panelsStayOpen-collapseOneTwelve"
                  >
                    1.12 Información sobre decisiones que puedan afectar al
                    público
                  </button>
                </h2>
                <div
                  id="panelsStayOpen-collapseOneTwelve"
                  className="accordion-collapse collapse"
                  aria-labelledby="panelsStayOpen-headingOneTwelve"
                >
                  <div className="accordion-body">
                    <div className="list-group">
                      <li className="list-group-item list-group-item-action ">
                        <div className="list-group">
                          <a
                            href="/noticias/#comunicados-prensa"
                            className="list-group-item list-group-item-action"
                            aria-current="true"
                            rel="noreferrer"
                          >
                            Comunicados de prensa
                          </a>
                        </div>
                      </li>
                    </div>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2
                  className="accordion-header"
                  id="panelsStayOpen-headingOneOneThree"
                >
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseOneOneThree"
                    aria-expanded="false"
                    aria-controls="panelsStayOpen-collapseOneOneThree"
                  >
                    1.13 Entes y autoridades que lo vigilan
                  </button>
                </h2>
                <div
                  id="panelsStayOpen-collapseOneOneThree"
                  className="accordion-collapse collapse"
                  aria-labelledby="panelsStayOpen-headingOneOneThree"
                >
                  <div className="accordion-body">
                    <div className="list-group">
                      <a
                        href="https://apiwebtm.com/uploads/1_13_Entes_y_autoridades_que_lo_vigilan_c7f748d797.pdf"
                        className="list-group-item list-group-item-action"
                        aria-current="true"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Entes y autoridades que lo vigilan
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2
                  className="accordion-header"
                  id="panelsStayOpen-headingOneFourteen"
                >
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseOneFourteen"
                    aria-expanded="false"
                    aria-controls="panelsStayOpen-collapseOneFourteen"
                  >
                    1.14 Publicación de hojas de vida
                  </button>
                </h2>

                <div
                  id="panelsStayOpen-collapseOneFourteen"
                  className="accordion-collapse collapse"
                  aria-labelledby="panelsStayOpen-headingOneFourteen"
                >
                  <div className="accordion-body">
                    <div className="accordion-item">
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-heading2021"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapse2021"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapse2021"
                          >
                            2021
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapse2021"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-heading2021"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <li className="list-group-item list-group-item-action ">
                                Control interno
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/ACTA_DE_PRESENTACION_DE_OFERTA_970910983b.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Acta de Presentación de Oferta
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Resolucion_No_162_de_2021_6fffd04e5f.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Resolucion No 162 de 2021
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/VERIFICACION_HOJAS_DE_VIDA_9773b983a7.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Verificación de hojas de vida
                                  </a>{' '}
                                </div>
                              </li>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="accordion-item">
                <h2
                  className="accordion-header"
                  id="panelsStayOpen-headingOnefifteen"
                >
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseOnefifteen"
                    aria-expanded="false"
                    aria-controls="panelsStayOpen-collapseOnefifteen"
                  >
                    1.15 Convocatoria
                  </button>
                </h2>

                <div
                  id="panelsStayOpen-collapseOnefifteen"
                  className="accordion-collapse collapse"
                  aria-labelledby="panelsStayOpen-headingOnefifteen"
                >
                  <div className="accordion-body">
                    <div className="accordion-item">
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingfifteen2025"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapsefifteen2025"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapsefifteen2025"
                          >
                            2025
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapsefifteen2025"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingfifteen2025"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <li className="list-group-item list-group-item-action ">
                                Control interno
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Convotaria_e756eb1a21.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Convocatoria
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/ACTA_DEL_COMITE_EVALUADOR_CONVOCATORIA_CONTROL_INTERNO_780107af73.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Acta del comité evaluador convocatoria
                                    control interno
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/ACTA_DEL_COMITE_EVALUADOR_CONVOCATORIA_CONTROL_INTERNO_EVALUACION_7e7ce4ac56.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Acta de Comité Evaluador - Control Interno -
                                    Evaluación
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/RESOLUCION_POR_MEDIO_DE_LA_CUAL_SE_INFORMA_LOS_3_ASPIRANTES_PARA_EL_CARGO_DE_CONTROL_INTERNO_48fe70c262.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Resolución: Terna de aspirantes - Control
                                    Interno de Transmetro
                                  </a>
                                </div>
                              </li>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header" id="panelsStayOpen-headingTwo">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#panelsStayOpen-collapseTwo"
              aria-expanded="false"
              aria-controls="panelsStayOpen-collapseTwo"
            >
              2. Normativa
            </button>
          </h2>
          <div
            id="panelsStayOpen-collapseTwo"
            className="accordion-collapse collapse"
            aria-labelledby="panelsStayOpen-headingTwo"
          >
            <div className="accordion-body">
              <div className="accordion-item">
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingOneOne"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseTwoOne"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseTwoOne"
                    >
                      2.1 Normativa de la entidad o autoridad
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseTwoOne"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingTwoOne"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTwoOneOne"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTwoOneOne"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTwoOneOne"
                            >
                              2.1.1 Leyes
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTwoOneOne"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTwoOneOne"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <a
                                  href="https://apiwebtm.com/uploads/2_1_1_Normograma_2022_ff3fb5732a_9259c2f3dd.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Normograma 2022
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/NORMOGRAMA_TRANSMETRO_2023_2_4fd37cc31c.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Normograma 2023
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/NORMOGRAMA_TRANSMETRO_2024_9d7a6f912e.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Normograma 2024
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTwoOneTwo"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTwoOneTwo"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTwoOneTwo"
                            >
                              2.1.2 Decreto Único Reglamentario
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTwoOneTwo"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTwoOneTwo"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <a
                                  href="https://apiwebtm.com/uploads/2_1_2_Decreto_Unico_reglamentario_c8438889c5.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Decreto Único Reglamentario
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTwoOneThree"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTwoOneThree"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTwoOneThree"
                            >
                              2.1.3 Normativa aplicable
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTwoOneThree"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTwoOneThree"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <a
                                  href="https://apiwebtm.com/uploads/Resolucion_257_por_la_cual_se_modifica_la_Resolucion_119_2006_parametros_y_proc_para_liquidar_reconocimientos_economicos_a9354518b5.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2016
                                </a>
                                <li className="list-group-item list-group-item-action ">
                                  2017
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/RES_043_MANUAL_USUARIO_202211091225_1d4805e462.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Res 043 manual usuario
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/RES_107_2017_polit_prot_datos_trab_of_conprov_202211091224_349c6f82eb.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Res 107 2017 polit prot datos trab of
                                      conprov
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/RES_195_APRUEBAN_TABLAS_DE_RETENCION_DTMTL_202211091227_2bfdd783c0.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Res 195 aprueban tablas de retención DTMTL
                                    </a>{' '}
                                    <a
                                      href="https://apiwebtm.com/uploads/RESOLUCION_058_2017_crea_el_comite_archivo_202211091629_74cc8a03f3.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Resolución 058 -2017 crea el comite
                                      archivo
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/RESOLUCION_017_pago_concepto_dano_emergente_lucro_c_202211091222_e8113e5212.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Resolución 017 pago concepto dano
                                      emergente lucro
                                    </a>
                                  </div>
                                </li>
                                <li className="list-group-item list-group-item-action ">
                                  2019
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/POR_LA_CUAL_SE_IMPLEMENTA_Y_SE_REGLAMENTAEL_FUNCIONAMIENTO_ELCOMITE_INSTITUCIONAL_DE_GESTION_Y_DESEMPENO_de_193_2019_202210241650_a4466a776b.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Reglamento del Comité de Gestión y
                                      Desempeño Institucional
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/POR_EL_CUAL_SE_IMPLEMENTA_EL_PROGRAMA_DE_GESTION_DOCUMENTAL_d71193b13f.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Por el cual se implementa el programa de
                                      gestión documental
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/POR_LA_CUAL_SE_MODIFICA_EL_COMITE_DE_CONCILIACION_DE_TRANSMETRO_RES_33_2019_202210241629_bf53f6ef39.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Por la cual se modifica el comité de
                                      conciliación de Transmetro
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/POR_LA_CUAL_SE_ADOPTA_EL_CODIGO_DE_INTEGRIDAD_DE_TRANSMETRO_RES_105_2019_202210241635_6af95ca1cc.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Adopción del Código de Integridad de
                                      Transmetro
                                    </a>{' '}
                                    <a
                                      href="https://apiwebtm.com/uploads/Por_la_cual_se_crea_el_comite_de_Investigacion_de_accidentes_de_trabajo_Res_25_2019_202210241628_35efe2a992.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Creación del Comité de Investigación de
                                      Accidentes de Trabajo
                                    </a>
                                  </div>
                                </li>
                                {/* <a
                                  href="https://apiwebtm.com/uploads/Resolusiones_2020_45600bfc40.rar"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2020
                                </a> */}
                                <li className="list-group-item list-group-item-action ">
                                  2020
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/POR_LA_CUAL_SE_ADOPTA_EL_MANUAL_DE_SEGURIDA_Y_SALUD_EN_EL_TRABAJO_278_2020_fe782fd94d.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Adopción del Manual de Seguridad y Salud
                                      en el Trabajo 278-2020
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/POR_LA_CUAL_SE_DA_ALCANCE_A_LA_RESOLUCION_138_DE_20_POR_LA_CUAL_SE_ADOPTAN_MEDIDAS_SANITARIASS_TRANSITORIAS_EN_TRANS_SAS_142_2020_6097a58fdb.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Alcance a la Resolución 138 de 2020 -
                                      Medidas Sanitarias 142-2020
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/Por_medio_la_cual_seadopta_el_Manual_y_seguridad_en_el_trabajo_res_278_2020_4acb8be9da.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Adopción del Manual de Seguridad en el
                                      Trabajo Resolución 278-2020
                                    </a>{' '}
                                  </div>
                                </li>
                                {/* <a
                                  href="https://apiwebtm.com/uploads/Resolusiones_2021_e8bea9ed83.rar"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2021
                                </a> */}
                                <li className="list-group-item list-group-item-action ">
                                  2021
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/POR_LA_CUAL_SE_ADOPTA_UNA_METODOLOGIA_PARA_LA_VALORACION_DEL_RIESGO_PROCESAL_167_2021_598f9ab3d8.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Adopción de Metodología para Valoración
                                      del Riesgo Procesal 167-2021
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/POR_LA_CUAL_DE_ADOPTAN_E_IMPLEMENTA_LAS_TABLAS_DE_CONTROL_DE_ACCESO_DE_TRANSMETRO_SAS_141_2021_5e1c486066.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Adopción e Implementación de Tablas de
                                      Control de Acceso 141-2021
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/POR_LA_CUAL_DE_ADOPTAN_E_IMPLEMENTA_LAS_TABLAS_DE_CONTROL_DE_ACCESO_DE_TRANSMETRO_SAS_141_2021_1_91ab4ee980.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Adopción e implementación de Tablas de
                                      Control de Acceso 141-2021_1
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/POR_LA_CUAL_SE_ADOPTA_Y_SE_IMPLEMENTA_EL_SISTEMA_INTEGRADO_DE_CONSERVACION_SIC_DE_TRANSMETRO_SAS_144_2021_02483f43c7.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Sistema Integrado de Conservación SIC
                                      Transmetro SAS 144-2021
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/POR_LA_CUAL_SE_ADOPTA_EL_BANCO_TERMINOLOGIA_DE_SERIES_Y_SUBSERIES_099_2021_413466ccb5.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Banco de Terminología de Series y
                                      Subseries 099-2021
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/POR_LA_CUAL_SE_APRIEBA_EL_INDICE_DE_INFORMACION_CLASIFICADA_Y_RESERVADA_DE_TRANSMETRO_100_21_eacfb7e996.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Índice de Información Clasificada y
                                      Reservada Transmetro 100-21
                                    </a>{' '}
                                  </div>
                                </li>
                                <li className="list-group-item list-group-item-action ">
                                  2023
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/Resolucion_Creacion_Comite_de_Contratacion_1_d8c37d11f7.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Resolución-Creación Comité de Contratación
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/Reglamento_Interno_a98b9d5de0.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Reglamento Interno de Trabajo
                                    </a>{' '}
                                    <a
                                      href="https://apiwebtm.com/uploads/Resolucion_No_134_DE_2023_c8a1ed2b7c.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Resol. 134 de 2023 da cumplimiento al dec.
                                      201 de 2023 que declara la tarde cívica
                                      del día 12 de octubre de 2023 en
                                      Barranquilla
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/RESOL_DIA_CIVICO_14_12_2023_00ce36a11b.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Resolución Día Civico 14-12-2023
                                    </a>
                                  </div>
                                </li>
                                {/* <a
                                      href="https://apiwebtm.com/uploads/Resolucion_021_2024_Tarde_civica_2_y_9_de_febrero_e501906ccf.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                    2024
                                    </a> */}
                                <li className="list-group-item list-group-item-action ">
                                  2024
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/Resolucion_021_2024_Tarde_civica_2_y_9_de_febrero_e501906ccf.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Resolución 021 2024 Tarde cívica 2 y 9 de
                                      febrero
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/RESOLUCION_N_052_DE_2024_22995c7c6c.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Resolución N° 052 de 2024
                                    </a>{' '}
                                    <a
                                      href="https://apiwebtm.com/uploads/RESOLUCION_DIA_CIVICO_15_DE_JULIO_DE_2024_b1faf3ad68.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Resolución para el Día Cívico del 15 de
                                      Julio de 2024
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/Resolucion_167_99892e08d8.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Resolución 167
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/Resolucion_242_compressed_1_1e4da1c49b.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Resolución 242
                                    </a>
                                  </div>
                                </li>
                                <li className="list-group-item list-group-item-action ">
                                  2025
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/Resolucion_Compensacion_laboral_Semana_Santa_7e7616697b.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Resolución para Semana Santa
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/RESOLUCION_TARDE_CIVICA_6_DE_JUNIO_DE_2025_1_fe3bb87356.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Resolución tarde cívica 6 de junio
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/RESOLUCION_074_DE_2025_f80ee5151f.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Resolución 074
                                    </a>
                                  </div>
                                </li>
                                <li className="list-group-item list-group-item-action ">
                                  2026
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/RESOLUCION_097_2026_INCREMENTO_SALARIAL_04a77a66be.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                     Resolución 097-2026 Incremento Salarial
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/RESOLUCION_039_DE_2026_POR_MEDIO_DE_LA_CUAL_SE_DA_CUMPLIMIENTO_AL_DECRETO_0052_DE_2026_EXPEDIDO_POR_EL_ALCALDE_DISTRITAL_DE_BARRANQUILLA_TARDE_CIVICA_6aab1aad4a.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Resolucion 039 De 2026 Por Medio De La Cual Se Da Cumplimiento Al Decreto 0052 De 2026 Expedido Por El Alcalde Distrital De Barranquilla (Tarde Civica)
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/POR_LA_CUAL_SE_ACTUALIZA_EL_COMITE_INSTITUCIONAL_DE_COORDINACION_DE_CONTROL_INTERNO_1_compressed_c1f299be79.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                     Por La Cual Se Actualiza El Comité Institucional De Coordinación De Control Interno 
                                    </a>
                                  </div>
                                </li>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTwoOneThree"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTwoOneFour"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTwoOneFour"
                            >
                              2.1.4 Vínculo al Diario o Gaceta Oficial
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTwoOneFour"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTwoOneFour"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <a
                                  href=" https://www.barranquilla.gov.co/transparencia/normatividad/gaceta-distrital"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2.1.4.1 Gaceta distrital
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/gaceta_15_0e38beccc8.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2.1.4.2 Gaceta
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Gaceta_fondo_de_estabilizacion_a2aad75035.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2.1.4.3 Gaceta fondo de estabilizacion
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTwoOneFive"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTwoOneFive"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTwoOneFive"
                            >
                              2.1.5 Políticas
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTwoOneFive"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTwoOneFive"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <a
                                  href="https://apiwebtm.com/uploads/DECRETO_0151_2010_RESTRICCION_TRANSMETRO_1_9254e0b42c.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Políticas
                                </a>
                                {/* <a
                                  href="https://apiwebtm.com/uploads/Conpes_31c97a5272.rar"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONPES
                                </a>{' '} */}
                                <li className="list-group-item list-group-item-action ">
                                  Conpes
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/CONPES_3107_3_Abril_2001_50426700df.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Conpes 3107 - 3 Abril 2001
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/CONPES_3465_10_Abril_2007_88fb134d58.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Conpes 3465 - 10 Abril 2007
                                    </a>{' '}
                                    <a
                                      href="https://apiwebtm.com/uploads/CONPES_3348_18_Abril_2005_804ef18efd.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Conpes 3348 - 18 Abril 2005
                                    </a>{' '}
                                    <a
                                      href="https://apiwebtm.com/uploads/CONPES_3368_1_Agosto_2005_df2f27b0b4.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Conpes 3368 - 1 Agosto 2005
                                    </a>{' '}
                                    <a
                                      href="https://apiwebtm.com/uploads/CONPES_3539_25_Agosto_2008_aaacf9afbe.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Conpes 3539 - 25 Agosto 2008
                                    </a>{' '}
                                    <a
                                      href="https://apiwebtm.com/uploads/CONPES_3133_3_Sept_2001_74a920af98.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Conpes 3133 - 3 Sept 2001
                                    </a>{' '}
                                    <a
                                      href="https://apiwebtm.com/uploads/CONPES_3306_6_Sept_2004_de370abb2c.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Conpes 3306 - 6 Sept 2004
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/CONPES_3788_9_Diciembre_2013_2f8c79bfd7.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Conpes 3788 - 9 Diciembre 2013
                                    </a>{' '}
                                  </div>
                                </li>
                                <a
                                  href="https://apiwebtm.com/uploads/Manual_de_supervision_3ac138faa2.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Manual de supervisión
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/POLITICAS_Y_ESTANDARES_DE_SEGURIDAD_INFORMATICA_V2_e6a3914e4d.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Politicas y estandares de seguridad
                                  informatica V2
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Manual_del_Usuario_Vigente_Diciembre_23_2016_1_bdba5f9c08.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Manual del Usuario Vigente
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Manual_de_Funciones_f47c606dcd.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Manual de funciones
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CA_PO_002_PROTOCOLO_DE_ATENCION_Y_SERVICIO_AL_CIUDADANO_816b1abd5f.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Políticas, lineamientos y manuales
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/POLITICA_DE_DESCONEXION_LABORAL_e2b52d288b.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Politica De Desconexión Laboral
                                </a>
                                 <a
                                  href="https://apiwebtm.com/uploads/POLITICA_DE_PREVENCION_DEL_CONSUMO_DE_ALCOHOL_TABACO_VAPEADORES_PRODUCTOS_DE_NICOTINA_Y_SUSTANCIAS_PSICOACTIVAS_0b07532380.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Politica De Prevención Del Consumo De Alcohol, Tabaco, Vapeadores, Productos De Nicotina Y Sustancias Psicoactivas
                                </a>
                                 <a
                                  href="https://apiwebtm.com/uploads/POLITICA_DE_PREVENCION_Y_ATENCION_DEL_ACOSO_LABORAL_ACOSO_SEXUAL_EN_CONTEXTO_LABORAL_bcfa06f94a.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Politica De Prevención Y Atención Del Acoso Laboral, Acoso Sexual En Contexto Laboral
                                </a>
                                 <a
                                  href="https://apiwebtm.com/uploads/POLITICA_DE_SEGURIDAD_Y_SALUD_EN_EL_TRABAJO_05d16175c7.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Politica De Seguridad Y Salud En El Trabajo
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* <a
                          href="/"
                          className="list-group-item list-group-item-action"
                        >
                          2.1.6 Agenda Regulatoria
                        </a> */}
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTwoOnesix"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTwoOnesix"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTwoOnesix"
                            >
                              2.1.6 Agenda Regulatoria
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTwoOnesix"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTwoOnesix"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <p>
                                  Transmetro no expide actos administrativos de
                                  carácter general, solo se regulan el
                                  funcionamiento interno.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingOneOne"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseTwoTwo"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseTwoTwo"
                    >
                      2.2 Búsqueda de normas
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseTwoTwo"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingTwoTwo"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <a
                          href="https://www.suin-juriscol.gov.co/"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          2.2.1 Sistema Único de Información Normativa
                        </a>
                        <a
                          href="/"
                          className="list-group-item list-group-item-action"
                          target="_blank"
                          rel="noreferrer"
                        >
                          2.2.2 Sistema de búsquedas de normas
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header" id="panelsStayOpen-headingThree">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#panelsStayOpen-collapseThree"
              aria-expanded="false"
              aria-controls="panelsStayOpen-collapseThree"
            >
              3. Contratación
            </button>
          </h2>
          <div
            id="panelsStayOpen-collapseThree"
            className="accordion-collapse collapse"
            aria-labelledby="panelsStayOpen-headingThree"
          >
            <div className="accordion-body">
              <div className="accordion-item">
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingOneOne"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseThreeOne"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseThreeOne"
                    >
                      3.1 Plan anual de adquisiciones
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseThreeOne"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingThreeOne"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <a
                          href="https://apiwebtm.com/uploads/1_Modificacion_Plan_de_Adquisicion_2015_5a8d32bb06.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          2015
                        </a>
                        <a
                          href="/"
                          className="list-group-item list-group-item-action"
                        >
                          2016
                        </a>
                        <a
                          href="/"
                          className="list-group-item list-group-item-action"
                        >
                          2017
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/Plan_Anual_de_Adquisiciones_2018_7c2f13e9f2.pdf"
                          className="list-group-item list-group-item-action"
                          target="_blank"
                          rel="noreferrer"
                        >
                          2018
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/PPA_2019_30_1_2019_1_32272ef090.pdf"
                          className="list-group-item list-group-item-action"
                          target="_blank"
                          rel="noreferrer"
                        >
                          2019
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/PAA_2020_Y_MOD_PAA_2020_cd29739aa4.pdf"
                          className="list-group-item list-group-item-action"
                          target="_blank"
                          rel="noreferrer"
                        >
                          2020
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/PAA_Y_MOD_PAA_2021_3ca1e7e657.pdf"
                          className="list-group-item list-group-item-action"
                          target="_blank"
                          rel="noreferrer"
                        >
                          2021
                        </a>
                        {/* <a
                          href="https://apiwebtm.com/uploads/Planes_anuales_de_adquisiciones_2023_3dcb6450cd.zip"
                          className="list-group-item list-group-item-action"
                          target="_blank"
                          rel="noreferrer"
                        >
                          2023
                        </a> */}
                        <li className="list-group-item list-group-item-action ">
                          2023
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Modificaciones_PAA_2023_v2_f7b659a8f2.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              ModificacionesPAA_2023 v2
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Necesidades_PAA_2023_v2_25083a6504.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              NecesidadesPAA_2023 v2
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/PAA_2023_v1_d1e961cf09.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              PAA_2023_v1
                            </a>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2024
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/PAA_2024_9de66f6bbc.pdf"
                              className="list-group-item list-group-item-action"
                              target="_blank"
                              rel="noreferrer"
                            >
                              PAA 2024
                            </a>

                            <a
                              href="https://apiwebtm.com/uploads/Modificacion_1_PAA_4ce52d101f.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Modificación 1 PAA
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/PAA_17052024_pdf_e1642836cd.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Modificación 2 PAA
                            </a>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2025
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/PAA_ef10cc43ea.pdf"
                              className="list-group-item list-group-item-action"
                              target="_blank"
                              rel="noreferrer"
                            >
                              PAA 2025
                            </a>
                          </div>
                        </li>
                        <a
                          href="https://apiwebtm.com/uploads/PAA_2026_VI_PUBLICADO_bd1d7d1e56.pdf"
                          className="list-group-item list-group-item-action"
                          target="_blank"
                          rel="noreferrer"
                        >
                          2026
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingThreeTwo"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseThreeTwo"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseTrheeTwo"
                    >
                      3.2 Publicación de la información contractual
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseThreeTwo"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingThreeTwo"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <a
                          href="https://www.colombiacompra.gov.co/"
                          className="list-group-item list-group-item-action "
                        >
                          SECOP
                        </a>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTreeTwoOne"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTreeTwoOne"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTreeTwoOne"
                            >
                              Apertura proceso lista corta TM-LC--001-2023
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTreeTwoOne"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTreeTwoOne"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <ol>
                                  <span>Objeto:</span>
                                  Proceso de contratación bajo la modalidad de
                                  Invitación con Lista Corta, cuyo objeto es
                                  Contratar las pólizas de seguros Todo Riesgo
                                  Daños Materiales, Responsabilidad Civil
                                  Extracontractual y Manejo Global Entidades
                                  Estatales, requeridas para la adecuada
                                  protección de los bienes e intereses
                                  patrimoniales de Transmetro S.A.S, así como
                                  aquellos por los que sea o fuere legalmente
                                  responsable o le corresponda asegurar en
                                  virtud de disposición legal o contractual.
                                </ol>
                                <a
                                  href="https://apiwebtm.com/uploads/1_ANEXO_CARTA_DE_PRESENTACION_DE_LA_OFERTA_e52d503001.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  1 ANEXO CARTA DE PRESENTACIÓN DE LA OFERTA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ANEXO_2_CRONOGRAMA_DEL_PROCESO_b2b2ccbbfe.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ANEXO 2. CRONOGRAMA DEL PROCESO
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/BIENES_Y_VALORES_TRANSMETRO_2023_788c4cf885.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  BIENES Y VALORES TRANSMETRO 2023
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CARTA_DE_DE_INVITACION_PARA_PRESENTAR_PROPUESTA_123b12aefb.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CARTA DE DE INVITACION PARA PRESENTAR
                                  PROPUESTA
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/CDP_8d38956f41.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CDP
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CERTIFICADO_DE_SINIESTRALIDAD_AXA_TRANSMETRO_7ad8faa73e.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CERTIFICADO DE SINIESTRALIDAD AXA TRANSMETRO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CERTIFICADO_DE_SINIESTRALIDAD_EQUIDAD_ab7ae36839.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CERTIFICADO DE SINIESTRALIDAD EQUIDAD
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CERTIFICADO_NO_INHABILIDADES_E_INCOMPATIBILIDADES_1_8a7a040fae.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CERTIFICADO NO INHABILIDADES E
                                  INCOMPATIBILIDADES
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CERTIFICADO_NO_MULTAS_ef66767578.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CERTIFICADO NO MULTAS
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CERTIFICADO_SINIESTRALIDAD_CHUBB_2919206eab.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CERTIFICADO SINIESTRALIDAD CHUBB
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CONDICIONES_BASICAS_OBLIGATORIAS_2023_3d84eae8a7.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONDICIONES BASICAS OBLIGATORIAS 2023
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CONDICIONES_COMPLEMENTARIAS_2023_9caf8e4769.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONDICIONES COMPLEMENTARIAS 2023
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CONVOCATORIA_PROCESO_TM_LC_001_2023_429165d629.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONVOCATORIA PROCESO TM -LC 001 -2023
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/DESCRIPCION_DE_LA_INFRAESTRUCTURA_DE_LA_ESTACIONES_DEL_SITM_4de2fb87f9.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  DESCRIPCIÓN DE LA INFRAESTRUCTURA DE LA
                                  ESTACIONES DEL SITM
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ESTUDIOS_PREVIOS_TMLC_001_202302288720230710150741_e7c9bd51bf.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ESTUDIOS PREVIOS TMLC 001
                                  202302288720230710150741
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/MANUAL_DE_CONTRATACION_74b4761067.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  MANUAL DE CONTRATACION
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/MINUTA_CONTRACTUAL_94e3860fe1.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  MINUTA CONTRACTUAL
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/RUT_TRANSMETRO_S_A_S_fa896da6a1.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  RUT TRANSMETRO S.A.S.
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ADENDA_1_6ac1e4e908.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ADENDA No 01
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ADENDA_No_2_be8b53f7dd.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ADENDA No 02
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/OBSERVACIONES_PRESENTADAS_POR_SOLIDARIA_Y_EQUIDAD_c508412fd9.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  OBSERVACIONES PRESENTADAS POR SOLIDARIA Y
                                  EQUIDAD
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/RESPUESTAS_A_LAS_OBSERVACIONES_ff53d59678.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  RESPUESTAS A LAS OBSERVACIONES
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/DESCRIPCION_DE_LAS_INFRAESTRUCTURA_DE_LAS_ESTACIONES_c6ad214b4a.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  DESCRIPCION DE LAS INFRAESTRUCTURA DE LAS
                                  ESTACIONES
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CONDICIONES_COMPLEMENTARIAS_6b279f66fe.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONDICIONES COMPLEMENTARIAS
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CONVOCATOIRIA_EDITABLE_028d323f40.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONVOCATOIRIA EDITABLE
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CONDICIONES_BASICAS_OBLIGATORIAS_VF_2023_1_75df6f77ca.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONDICIONES BASICAS OBLIGATORIAS VF 2023 - 1
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/RESOLUCION_DE_COMITE_EVALUADOR_PROCESO_TM_LC_001_2022_15309405e8.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  RESOLUCION DE COMITE EVALUADOR PROCESO
                                  TM-LC-001-2022
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ACTA_PRESENTA_DE_OFERTA_159e95ce15.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ACTA PRESENTA DE OFERTA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/informe_de_evaluacion_c1ff44f4b6.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  INFORME DE EVALUACIÓN
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/evaluacion_financiera03085620230728164009_280ec6ccfa.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACIÓN FINANCIERA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/evaluacion_tecnica03085720230728164046_8c4105e8e0.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACIÓN TÉCNICA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/EVALUACION_DE_EXPERIENCIA_8593163986.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACIÓN DE EXPERIENCIA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/evaluacion_juridica03084520230728144220_c7ba6352c9.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACIÓN JURÍDICA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INFORME_DEFINITIVO_COMITE_EVALUA_03109420230801134737_4257eb7da1.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  INFORME DEFINITIVO DEL COMITÉ EVALUADOR
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/POR_LA_CUAL_SE_ADJUDICATM_LC_OO_103109620230801135024_45498ca425.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ACTA DE ADJUDICACIÓN TM-LC-001-2023
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/PROPUESTA_ECONOMICA_LA_EQUIDAD_SEGUROS_GENERALES_OC_da9ef42f94.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  PROPUESTA ECONÓMICA LA EQUIDAD SEGUROS
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CONTRATO_POLIZAS_2023_EQUIDAD_SEGUROS_bb032f0c79.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONTRATO PÓLIZAS 2023 EQUIDAD SEGUROS
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTreeTwoTwo"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTreeTwoTwo"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTreeTwoTwo"
                            >
                              Apertura proceso lista corta TM-LC--002-2023
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTreeTwoTwo"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTreeTwoTwo"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <ol>
                                  <span> Objeto: </span>
                                  Adquisición de insumos de ferretería y
                                  repuestos, para el mantenimiento de la
                                  infraestructura del sistema integrado de
                                  transporte masivo de Barranquilla y su área
                                  metropolitana, Transmetro
                                </ol>
                                <a
                                  href="https://apiwebtm.com/uploads/CDP_d173942db5.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CDP
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ESTUDIOS_PREVIOS_2e6bac61c2.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ESTUDIOS PREVIOS
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/CARTA_INVITACION_1677b58f0d.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CARTA INVITACION
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CRONOGRAMA_4ea33df50f.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CRONOGRAMA
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/CONVOCATORIA_TM_LC_002_2023_de3b1b12cf.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONVOCATORIA TM-LC-002-2023
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ANEXO_1_aa5b38d832.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ANEXO 1
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ANEXO_2_42fc323c88.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ANEXO 2
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CERTIFICACION_DE_NO_MULTA_96fc9c3338.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CERTIFICACION DE NO MULTA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CERTIFICADO_DE_INHABILIDADES_d656af0f0a.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CERTIFICADO DE INHABILIDADES
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/PROYECTO_MINUTA_CONTRACTUAL_5efe96e6ea.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  PROYECTO MINUTA CONTRACTUAL
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/MANUAL_DE_CONTRATACION_TRANSMETRO_651c54ae72.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  MANUAL DE CONTRATACIÓN TRANSMETRO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/RUT_TRANSMETRO_S_A_S_3edc13612e.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  RUT TRANSMETRO S.A.S
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ACTA_DE_VISITA_03109320230801134626_2dd3ccfd31.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ACTA DE VISITA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Invesakk_1_f5f2b08769.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  INVESAKK
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Ferreteria_La_roca_19d363cfb8.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  FERRETERIA LA ROCA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Respuesta_Observaciones_TM_LC_002_2023_84c4f03181.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  RESPUESTA OBSERVACIONES TM-LC-002-2023
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ACLARATORIA_ANEXO_CARTA_DE_PRESENTACION_DE_LA_OFERTA_6890002ae7.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ACLARATORIA ANEXO CARTA DE PRESENTACIÓN DE LA
                                  OFERTA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ADENDA_1_2_dc5687a03c.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ADENDA 1
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ACTA_PRESENTACION_DE_OFERTAS_00203178920230808170040_cc2e10a95e.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ACTA PRESENTACIÓN DE OFERTAS
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/resolucion_10902570620230809101506_9870d851b3.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  RESOLUCIÓN DESIGNACIÓN COMITÉ EVALUADOR
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/EVALUACION_TECNICA_e0d62c9863.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACIÓN TÉCNICA Y EXPERIENCIA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/EVALUACION_JURIDICA_TM_LC_00203194120230809165625_5a34e7d821.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACIÓN JURÍDICA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Evaluacion_Financiera_del_Proceso_de_Contratacion_TM_LC_002_2023_a8eae5a027.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Evaluación Financiera
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Informe_de_Evaluacion_Consolidado_4275cc89f0.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  INFORME DE EVALUACIÓN CONSOLIDADO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INFORME_FINAL_DE_EVALUACION_5568cbba42.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  INFORME FINAL DE EVALUACIÓN
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INFORME_COMITE_EVALUADOR_7998faf3d1.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  INFORME COMITÉ EVALUADOR
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/POR_LA_CUAL_SE_ADJUDICA_EL_PROCESO_LISTA_CORTA_TM_LC_002_2023_fdd98f5695.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  POR LA CUAL SE ADJUDICA EL PROCESO LISTA CORTA
                                  TM-LC-002-2023
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CONTRATO_TRANSMETRO_TM_LC_002_2023_752284df02.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONTRATO TRANSMETRO TM-LC-002-2023.
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/F_RP_INVERSIONES_LA_ROCA_296474700b.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  F.RP- INVERSIONES LA ROCA
                                </a>
                                <a
                                  href="https://sastransmetro-my.sharepoint.com/:b:/g/personal/scahuana_transmetro_gov_co/EUB-Y1TWqf5IkrNdP5dc62wBnktD6c48o1rejfIUfV6vxw"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONTRATO TM-LC-002-2023
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTreeTwoThree"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTreeTwoThree"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTreeTwoThree"
                            >
                              Apertura Proceso lista corta TM-LC--003-2023
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTreeTwoThree"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTreeTwoThree"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <ol>
                                  <span> Objeto: </span>
                                  Contratar las pólizas de seguros
                                  Responsabilidad Civil de Servidores Públicos,
                                  infidelidad de Riesgos Financieros, requeridas
                                  para la adecuada protección de los bienes e
                                  intereses patrimoniales de Transmetro S.A.S.,
                                  así como aquellos por los que sea o fuere
                                  legalmente responsable o le corresponda
                                  asegurar en virtud de disposición legal o
                                  contractual”.
                                </ol>
                                <a
                                  href="https://apiwebtm.com/uploads/ANEXO_CARTA_DE_PRESENTACION_DE_LA_OFERTA_e7f0a480a4.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ANEXO CARTA DE PRESENTACIÓN DE LA OFERTA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CONDICIONES_BASICAS_OBLIGATORIAS_2023_2024_RCSP_Y_IRF_5aac68b852.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONDICIONES BÁSICAS OBLIGATORIAS 2023-2024
                                  RCSP Y IRF
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/CONDICIONES_COMPLEMENTARIAS_RCSP_Y_IRF_2023_2024_99d14babc7.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONDICIONES COMPLEMENTARIAS RCSP Y IRF
                                  2023-2024
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CONVOCATORIA_5ca1ce6f31.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONVOCATORIA
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/CRONOGRAMA_DEL_PROCESO_b5a82f7202.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CRONOGRAMA DEL PROCESO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Estados_Financieros_Transmetro_2022_2021_1_53ee12f1a8_0ae14487db.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ESTADOS FINANCIEROS TRANSMETRO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ESTUDIOS_PREVIOS_1b0e7b635f.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ESTUDIOS PREVIOS
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/F_CDP_POLIZAS_0c93c3a78b.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  F.CDP- PÓLIZAS
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/FORMULARIO_IRF_6ae6c4f882.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  FORMULARIO IRF
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/FORMULARIO_RESP_C_SERV_PUB_9ec600cbde.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  FORMULARIO RESP C. SERV. PUB
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INVITACION_PARA_PRESENTAR_PROPUESTA_54a5900a53.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  INVITACIÓN PARA PRESENTAR PROPUESTA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/OBSERVACION_PRESENTADA_AXA_COLPATRIA_5a667ffe05.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  OBSERVACIÓN PRESENTADA AXA COLPATRIA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/OBSERVACION_EXTEMPORANEA_EQUIDAD_SEGUROS_9b1ab8adc5.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  OBSERVACIÓN EXTEMPORÁNEA EQUIDAD SEGUROS
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/RESPUESTA_OBSERVACIONES_6530108f3d.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  RESPUESTA OBSERVACIONES
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ANEXO_7_CERTIFICADO_SINIESTRALIDAD_AXA_COLPATRIA_e123cab065.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ANEXO 7 - CERTIFICADO DE SINIESTRALIDAD AXA
                                  COLPATRIA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ANEXO_7_CERTIFICADO_SINIESTRALIDAD_CHUBB_DE_COLOMBIA_cdd7052907.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ANEXO 7 CERTIFICADO SINIESTRALIDAD CHUBB DE
                                  COLOMBIA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ANEXO_8_CERTIFICADO_DE_MULTAS_Y_SANCIONES_af895303c6.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ANEXO 8 CERTIFICADO DE MULTAS Y SANCIONES
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ANEXO_9_CERTIFICADO_NO_INHABILIDADES_E_INCOMPATIBILIDADES_e61ad0f24f.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ANEXO 9 - CERTIFICADO DE NO INHABILIDADES E
                                  INCOMPATIBILIDADES
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ANEXO_10_MINUTA_DEL_CONTRATO_2976c97952.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ANEXO 10 - MINUTA DEL CONTRATO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ANEXO_11_MANUAL_DE_CONTRATACION_TRANSMETRO_b40341b265.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ANEXO 11 - MANUAL DE CONTRATACIÓN TRANSMETRO
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/FORMULARIIO_RESPONSABILIDAD_CIVIL_ACTUALIZADOS_5621272d77.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  FORMULARIO RESPONSABILIDAD CIVIL ACTUALIZADO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/FORMULARIO_IRF_ACTUALIZADOS_4d7ada17e7.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  FORMULARIO IRF ACTUALIZADO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/CONVOCATORIA_EDITABLE_56ebb97b02.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONVOCATORIA EDITABLE
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ACTA_ACLARATORIA_RESPUESTA_OBSERVACIONES_bf4cc14799.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CTA ACLARATORIA RESPUESTA OBSERVACIONES
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INFORME_DE_EVALUACIO_Ndocx_07341c4480.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  INFORME DE EVALUACIÓN
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/EVALUACION_RCSP_b9387fd3b8.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACIÓN RCSP
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/EVALUACION_IRF_fe5893d5b3.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACIÓN IRF
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/informe_final04298920231213145116_66c5fbca1b.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  INFORME FINAL DE EVALUACIÓN
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/resolucion04299120231213145145_f6233eae5d.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ADJUDICACIÓN TM-LC003-2023
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTreeTwoFour"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTreeTwoFour"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTreeTwoFour"
                            >
                              PROCESO LISTA CORTA TM-LC-001-2025
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTreeTwoFour"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTreeTwoFour"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <ol>
                                  <span> Objeto: </span>
                                  La ejecución integral de las obras civiles
                                  requeridas para la implementación del proyecto
                                  de acceso único al Portal de Soledad del SITM
                                  de Barranquilla y su Área Metropolitana,
                                  Transmetro, conforme a los diseños y
                                  especificaciones técnicas establecidas.
                                </ol>
                                <a
                                  href="https://apiwebtm.com/uploads/1_CARTA_DE_INVITACION_VF_PROCESO_TM_LC_001_2025_0a8234d6cb.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  1 CARTA DE INVITACIÓN VF PROCESO
                                  TM-LC-001-2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/2_CONVOCATORIA_VF_PROCESO_TM_LC_001_2025_46ac78aa1f.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2 CONVOCATORIA VF PROCESO TM-LC-001-2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/3_ANEXO_13_ANEXO_TENICO_ba20eef241.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  3 ANEXO 13 - ANEXO TENICO_
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/4_ANEXO_12_PRESUPUESTO_OFICIAL_APU_pdf_2f9c003bed.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  4 ANEXO 12 PRESUPUESTO OFICIAL - APU pdf
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/5_ANEXO_11_OFRECIMIENTO_ECONOMICO_PDF_2_21770d432e.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  5 ANEXO 11, OFRECIMIENTO ECONOMICO.PDF2
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/5_ANEXO_11_OFRECIMIENTO_ECONOMICO_d6442b985f.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  5 ANEXO 11, OFRECIMIENTO ECONOMICO_
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/6_MANUAL_DE_CONTRATACION_MODIFICACION_RESOLUCION_NO_160_2025_33c06e8973.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  6 MANUAL DE CONTRATACION - MODIFICACION
                                  RESOLUCION NO. 160- 2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/7_Analisis_Sector_y_Estudio_Previo_VF_48387c2b92.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  7 Analisis Sector y Estudio Previo VF
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/8_CDP_NO_1170_2de7629798.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  8 CDP NO 1170
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/9_ANEXO_MINUTA_DEL_CONTRATO_bb04ed3e77.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  9 ANEXO MINUTA DEL CONTRATO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ADENDA_No_1_TM_LC_001_202520250910150827132771_99889bc802.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ADENDA No.1 TM-LC-001-2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ACTA_DE_AUDIENCIA_DE_PRESNTACION_DE_OFERTA_2b1968a45e.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ACTA DE AUDIENCIA DE PRESNTACION DE OFERTA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ACTO_ADMON_POR_LA_CUAL_SE_DESIGNA_EL_COMITE_EVALUADOR_DEL_PROCESO_TM_LC_001_2025_0a1046e585.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ACTO ADMON POR LA CUAL SE DESIGNA EL COMITE
                                  EVALUADOR DEL PROCESO TM LC 001-2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/EVALUACION_JURIDICA_PROCESO_TM_LC_001_2025_f1f4c955f4.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACION JURIDICA PROCESO TM-LC-001-2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/EVALUACION_TECNICA_PROCESO_TM_LC_001_2025_f3b8247b64.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACION TECNICA PROCESO TM-LC-001-2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INFORME_EVALUACION_FINACIERA_PROCESO_TM_LC_001_2025_2325be0bf9.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  INFORME EVALUACION FINACIERA PROCESO
                                  TM-LC-001-2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INFORME_DE_EVALUACION_DEFINITIVO_20250919152000134191_rotated_8fc7f65ef2.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  INFORME DE EVALUACION DEFINITIVO 2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Resolucion_No_204_2025_Adjudicacion_Proceso_TM_LC_001_2025_4c1bdb9708.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Resolución No.204-2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/EVALUACION_FINAL_rotated_1_2_109782cc74.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACION FINAL
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/PROPUESTA_ANTARE_COMPLETA_1_a082932ddc.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  PROPUESTA ANTARE COMPLETA
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTreeTwoFive"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTreeTwoFive"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTreeTwoFive"
                            >
                              PROCESO LISTA CORTA TM-LC-002-2025
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTreeTwoFive"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTreeTwoFive"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <ol>
                                  <span> Objeto: </span>
                                  EJECUCIÓN INTEGRAL DE OBRAS DE MANTENIMIENTO,
                                  MEJORAMIENTO Y ADECUACIÓN DE LA
                                  INFRAESTRUCTURA FÍSICA DE LAS ESTACIONES DEL
                                  SISTEMA INTEGRADO DE TRANSPORTE MASIVO DE
                                  BARRANQUILLA TRANSMETRO
                                </ol>
                                <a
                                  href="https://apiwebtm.com/uploads/1_CARTA_DE_INVITACION_2c2cb878c1.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  1 CARTA DE INVITACION
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/2_CONVOCATORIA_PROCESO_TM_LC_002_2025_OBRAS_ESTACIONES_1_9417593ad6.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2 CONVOCATORIA PROCESO TM-LC-002-2025 OBRAS
                                  ESTACIONES
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/3_ANEXO_NO_13_TECNICO_OBRAS_CIVILES_ESTACIONES_SITM_1_1_f4401be31a.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  3 ANEXO NO. 13 TECNICO OBRAS CIVILES
                                  ESTACIONES SITM
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/4_Anexo_12_PRESUPUESTO_OFICIAL_APUS_4a918fcea4.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  4 Anexo 12 PRESUPUESTO OFICIAL - APUS
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/5_ANEXO_11_OFRECIMIENTO_ECONOMICO_44864ce158.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  5 ANEXO 11 OFRECIMIENTO ECONOMICO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/6_MANUAL_DE_CONTRATACION_MODIFICACION_RESOLUCION_NO_160_2025_7e65ccd207.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  6 MANUAL DE CONTRATACION - MODIFICACION
                                  RESOLUCION NO. 160- 2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ESUDIO_PREVIO_1_b95fcd18cb.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ESTUDIO PREVIO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/8_F_CDP_1219_ECUCION_INTEGRAL_DE_OBRAS_DE_MANTENIMIENTO_10_09_2025_dd9e88d86e.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  8 F.CDP 1219 ECUCIÓN INTEGRAL DE OBRAS DE
                                  MANTENIMIENTO 10-09-2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/9_ANEXO_16_MINUTA_DEL_CONTRATO_3_59fb5ae0e7.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  9 ANEXO 16 MINUTA DEL CONTRATO (3)
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/acta_de_ofertas20250922155204134342_bfe42fe530.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Acta de Ofertas
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/RESOLUCION_POR_LA_CUAL_SE_DESIGNA_EL_COMITE_EVALUADOR_272471acd8.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  RESOLUCION POR LA CUAL SE DESIGNA EL COMITE
                                  EVALUADOR
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/EVALUACION_FINAL_rotated_6930fa57b1.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACION FINAL_rotated
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/EVALUACION_TECNICA_df3499255a.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACION TECNICA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/EVALUACION_FINANCIERA_rotated_b2388e7845.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACION FINANCIERA_rotated
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/EVALUACION_JURIDICA_1_e736e5063f.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACION JURIDICA
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/contrato_el_encanto20251003112527136587_558b823829.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONTRATO
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/RESOLUCION_POR_LA_CUAL_SE_DESIGNA_EL_COMITE_EVALUADOR_1_f8f736f18f.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  RESOLUCION POR LA CUAL SE DESIGNA EL COMITE
                                  EVALUADOR
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/PROPUESTA_PROCESO_TM_LC_002_2025_1_1_6a8c22a9e6.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  PROPUESTA PROCESO TM LC 002-2025
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTreeTwoSix"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTreeTwoSix"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTreeTwoSix"
                            >
                              PROCESO LISTA CORTA TM-LC-003-2025
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTreeTwoSix"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTreeTwoSix"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <ol>
                                  <span> Objeto: </span>
                                  SUMINISTRO, INSTALACIÓN, PUESTA EN MARCHA Y
                                  CONFIGURACIÓN DE EQUIPOS ELECTRÓNICOS, DE
                                  TECNOLOGÍA Y SOFTWARE PARA LA MODERNIZACIÓN
                                  TECNOLÓGICA DEL SISTEMA INTEGRADO DE
                                  TRANSPORTE MASIVO DE BARRANQUILLA, TRANSMETRO
                                </ol>
                                <a
                                  href="https://apiwebtm.com/uploads/1_CARTA_DE_INVITACION_10186f9645.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  1 CARTA DE INVITACION
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/2_CONVOCATORIA_PROCESO_TECNOLOGIA_ESTACIONES_D_1_46a4454207.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2 CONVOCATORIA PROCESO TECNOLOGIA ESTACIONES
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/3_ESTUDIOS_PREVIOS_15a417b75d.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  3. ESTUDIOS PREVIOS
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/4_F_CDP_1267_MODERNIZACION_TECNOLOGICA_DEL_SISTEMA_INTEGRADO_DE_TRANSPORTE_MASIVO_DE_BARRANQUILLA_e89cf7f413.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  4. F.CDP-1267 - MODERNIZACIÓN TECNOLÓGICA DEL
                                  SISTEMA INTEGRADO DE TRANSPORTE MASIVO DE
                                  BARRANQUILLA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/5_ANEXO_10_TECNICO_ESPECIFICACIONES_c99f7ea0a4.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  5. ANEXO 10 TECNICO - ESPECIFICACIONES
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/6_MANUAL_DE_CONTRATACION_MODIFICACION_RESOLUCION_NO_160_2025_e11e3eba31.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  6. MANUAL DE CONTRATACION - MODIFICACION
                                  RESOLUCION NO. 160- 2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/7_ANEXO_PRESUPUESTO_OFICIAL_ad3ab72442.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  7. ANEXO PRESUPUESTO OFICIAL
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/8_ANEXO_MATRIZ_DE_RIESGOS_4a069bcec3.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  8. ANEXO MATRIZ DE RIESGOS
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/9_ANEXO_MINUTA_CONTRACTUAL_30c1d3afd2.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  9. ANEXO MINUTA CONTRACTUAL
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/10_ANEXO_CERTIFICACION_DE_CUMPLIMIENTO_DE_ESPECIFICACIONES_TECNICAS_d188537234.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  10. ANEXO CERTIFICACIÓN DE CUMPLIMIENTO DE
                                  ESPECIFICACIONES TECNICAS
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/11_ANEXO_OFERTA_ECONOMICA_160452c906.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  11. ANEXO OFERTA ECONOMICA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ADENDA_No_120251021155246138765_1c0aaf2c20.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ADENDA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ADENDA_No_2_Proceso_TM_LC_003_2025_f307a8400c.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ADENDA No.2
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/RESPUESTAS_A_LAS_OBSERVACIONES_PLIEGOS_CONDICIONES_TM_LC_003_2025_72bdceddfd.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  RESPUESTAS A LAS OBSERVACIONES PLIEGOS
                                  CONDICIONES
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTreeTwoSeven"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTreeTwoSeven"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTreeTwoSeven"
                            >
                              PROCESO LISTA CORTA TM-LC-004-2025
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTreeTwoSeven"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTreeTwoSeven"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <ol>
                                  <span> Objeto: </span>
                                  SUMINISTRO E INSTALACIÓN DE LAS ESTRUCTURAS DE
                                  CERRAMIENTO PERIMETRAL Y PUERTAS DE ACCESO
                                  PARA LAS ESTACIONES DEL SISTEMA INTEGRADO DE
                                  TRANSPORTE MASIVO DE BARRANQUILLA, TRANSMETRO
                                </ol>

                                <a
                                  href="https://apiwebtm.com/uploads/1_Carta_de_Invitacion_Para_presentar_Propuesta_Proceso_No_41eb7c815b.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  1 Carta de Invitación Para presentar Propuesta
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/2_CONVOCATORIA_PROCESO_TM_LC_004_2025_1_8457d4c82e.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2 CONVOCATORIA PROCESO TM-LC-004-2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/3_ANEXO_10_TECNICO_CERRAMIENTO_1_b9db9bcea5.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  3 ANEXO 10 TECNICO CERRAMIENTO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/4_Anexo_12_PRESUPUESTO_OFICIAL_43d415314c.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  4 Anexo 12 PRESUPUESTO OFICIAL
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/5_ANEXO_9_OFRECIMIENTO_ECONOMICO_8d719e3679.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  5 ANEXO 9 OFRECIMIENTO ECONOMICO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/6_ESTUDIOS_PREVIOS_20251031173840140172_compressed_832418b3ea.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  6 ESTUDIOS PREVIOS
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/7_vf_TM_LC_004_2025_Anexo_Matriz_de_riesgos_53afb7edc6.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  7 Anexo Matriz de riesgos
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/8_F_CDP_1326_CERRAMIENTO_PERIMETRAL_OCTUBRE_CONVENIO_DISTRITO_d27b65d494.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  8 F.CDP 1326 - CERRAMIENTO PERIMETRAL OCTUBRE
                                  CONVENIO DISTRITO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/9_MANUAL_DE_CONTRATACION_MODIFICACION_RESOLUCION_NO_160_2025_compressed_2788945a7e.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  9. MANUAL DE CONTRATACION - MODIFICACION
                                  RESOLUCION NO. 160- 2025
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTreeTwoEight"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTreeTwoEight"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTreeTwoEight"
                            >
                              PROCESO LISTA CORTA TM-LC-005-2025
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTreeTwoEight"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTreeTwoEight"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <ol>
                                  <span> Objeto: </span>
                                  SUMINISTRO, INSTALACIÓN, PUESTA EN MARCHA Y
                                  CONFIGURACIÓN DE EQUIPOS ELECTRÓNICOS, DE
                                  TECNOLOGÍA Y SOFTWARE PARA LA MODERNIZACIÓN
                                  TECNOLÓGICA DEL SISTEMA INTEGRADO DE
                                  TRANSPORTE MASIVO DE BARRANQUILLA, TRANSMETRO
                                </ol>

                                <a
                                  href="https://apiwebtm.com/uploads/1_CART_DE_INVITACION_8917280dd6.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  1. CARTA DE INVITACION
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/2_CONVOCATORIA_PROCESO_TM_LC_004_2025_6351321344.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2. CONVOCATORIA PROCESO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/3_ESTUDIOS_PREVIOS_20251031173840140172_18626fca23.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  3. ESTUDIOS PREVIOS
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/4_F_CDP_1267_MODERNIZACION_TECNOLOGICA_DEL_SISTEMA_INTEGRADO_DE_TRANSPORTE_MASIVO_DE_BARRANQUILLA_04820d70ab.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  4. F.CDP-1267 - MODERNIZACIÓN TECNOLÓGICA DEL
                                  SISTEMA INTEGRADO DE TRANSPORTE MASIVO DE
                                  BARRANQUILLA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/5_ANEXO_10_TECNICO_ESPECIFICACIONES_V14112025_7dafb383ea.docx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  5. ANEXO 10 TECNICO - ESPECIFICACIONES
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/6_MANUAL_DE_CONTRATACION_MODIFICACION_RESOLUCION_NO_160_2025_dce848f6a6.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  6. MANUAL DE CONTRATACION - MODIFICACION
                                  RESOLUCION NO. 160- 2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/7_ANEXO_12_PRESUPUESTO_OFICIAL_24276d104d.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  7. ANEXO 12 PRESUPUESTO OFICIAL
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/8_ANEXO_15_MATRIZ_DE_RIESGOS_b67a37f8f6.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  8. ANEXO 15 MATRIZ DE RIESGOS
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTreeTwoNine"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTreeTwoNine"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTreeTwoNine"
                            >
                              CONVOCATORIA SERVICIO DE AVALUO URBANO- No. 1 de
                              2025
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTreeTwoNine"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTreeTwoNine"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <a
                                  href="https://apiwebtm.com/uploads/CONVOCATORIA_AVALUO_PREDIOS_BARRANQUILLITA_1_1d63ac8741.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  CONVOCATORIA - AVALUO PREDIOS BARRANQUILLITA
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTreeTwoTem"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTreeTwoTem"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTreeTwoTem"
                            >
                              CONVOCATORIA  INVITACION ABIERTA  : IA-TM-001-2026
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTreeTwoTem"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTreeTwoTem"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <ol>
                                  <span> OBJETO: </span>
                                  ADQUISICIÓN DE OCHO (8) VEHÍCULOS TIPOLOGÍA
                                  BUSETÓN, CON MOTORES A GNV, TECNOLOGÍA EURO
                                  VI, EQUIPADOS CON MOTOR DE COMBUSTIÓN INTERNA
                                  DE CUATRO (4) CILINDROS, CON UN CILINDRAJE
                                  APROXIMADO DE 4.300 CM³, PARA LA OPERACIÓN DE
                                  TRANSMETRO S.A.S.
                                </ol>
                                <a
                                  href="https://apiwebtm.com/uploads/vf_VF_EP_Y_ANALISIS_IA_TM_001_2026_f153f9fb4e.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF EP Y ANALISIS IA-TM-001-2026
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/F_CDP_BUSES_eaa3805c8b.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  F.CDP - BUSES
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/vf_VF_PREPLIEGO_DE_CONDICIONES_IA_TM_001_2026_final_b3001f3bc5.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  (vf.)VF PREPLIEGO DE CONDICIONES
                                  IA-TM-001-2026 final
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/vf_VF_ANEXO_10_TECNICO_ESPECIFICACIONES_IA_TM_001_2026_1_final_ec9364d078.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  (vf.)VF ANEXO 10 TECNICO - ESPECIFICACIONES
                                  IA-TM-001-2026 1 final
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/VF_ANEXO_09_OFRECIMIENTO_ECONOMICO_IA_TM_001_2026_538d193b34.xlsx"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF ANEXO 09 - OFRECIMIENTO ECONOMICO-
                                  IA-TM-001-2026
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/VF_ANEXO_12_PRESUPUESTO_OFICIAL_IA_TM_001_2026_6d98ea0450.xlsx"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF ANEXO 12 PRESUPUESTO OFICIAL IA-TM-001-2026
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Anexo_No_13_MATRIZ_DE_RIESGOS_efa6896257.xlsx"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Anexo_No._13._MATRIZ_DE_RIESGOS
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ADENDA_No_2_PROCESO_IA_TM_001_2026_2_db1ba5cbf1.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ADENDA No. 2 PROCESO IA- TM-001-2026
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/ADENDA_No_3_LISTA_ABIERTA_1_2_f3d6e48725.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ADENDA No. 3 LISTA ABIERTA 1
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/ADENDA_No_4_LISTA_ABIERTA_1_1_cc1d637b7d.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ADENDA No. 4 LISTA ABIERTA 1
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/Observaciones_YUTONG_Anexo_Tecnico_Especificaciones_Tecnicas_1_0100748f84.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Observaciones_
                                  YUTONG_Anexo_Tecnico__Especificaciones_Tecnicas
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/Observacion_E_Navitrans_1_33fbfa3a9d.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Observacion E_Navitrans
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/Observaciones_licitacion_Transmetro_marzo_2026_1_29540967a7.xlsx"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Observaciones_licitacion_Transmetro_marzo_2026
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/OBSERVACIONES_FASICAR_1_83917d8ab0.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  OBSERVACIONES FASICAR
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/Obervaciones_al_Proceso_IATM_0012026_wisdoum_1_ae2ff14ed6.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Obervaciones_al_Proceso_IATM0012026_ wisdoum
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/VF_ANEXO_12_PRESUPUESTO_OFICIAL_IA_TM_001_2026_5e90d07d44.xlsx"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  (.)VF ANEXO 12 PRESUPUESTO OFICIAL
                                  IA-TM-001-2026
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/vf_vf_PLIEGO_DEFINITIVO_IA_TM_001_2026_final_1_1_0e1279dfc9.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  (...)vf vf PLIEGO DEFINITIVO IA-TM-001-2026
                                  final 1
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/20260306259_E_Superpolo_1_7bbc07fdde.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  20260306259E_Superpolo
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/vf_RESPUESTAS_OBSERVACIONES_IA_TM_001_2026_1_b78812e71a.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  vf RESPUESTAS OBSERVACIONES IA-TM-001-2026
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/vf_ANEXO_10_Especificaciones_Tecnicas_2496fffd27.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  vf ANEXO 10 Especificaciones Tecnicas
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTreeTwoEleven"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTreeTwoEleven"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTreeTwoEleven"
                            >
                              INVITACIÓN LISTA CORTA TM LC 001 2026
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTreeTwoEleven"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTreeTwoEleven"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <ol>
                                  <span> OBJETO: </span>
                                  CONTRATAR LA PRESTACIÓN DE SERVICIOS INTEGRAL
                                  DE SUMINISTRO DE PERSONAL OPERATIVO, LOGÍSTICO
                                  Y PROFESIONAL, ASÍ COMO LA PROVISIÓN DE
                                  INSUMOS, MATERIAL PEDAGÓGICO Y ELEMENTOS
                                  NECESARIOS, PARA LA PLANIFICACIÓN, EJECUCIÓN,
                                  ACOMPAÑAMIENTO Y EVALUACIÓN DE CAMPAÑAS DE
                                  SOCIALIZACIÓN EN CULTURA CIUDADANA DIRIGIDAS A
                                  LOS DISTINTOS ACTORES VIALES EN LAS ESTACIONES
                                  DEL SISTEMA DE TRANSPORTE MASIVO TRANSMETRO
                                  S.A.S., CON EL FIN DE FOMENTAR COMPORTAMIENTOS
                                  SEGUROS, BUEN USO DE LA INFRAESTRUCTURA,
                                  APROPIACIÓN DEL SISTEMA Y PROMOCIÓN DE
                                  PRÁCTICAS QUE CONTRIBUYAN A LA MOVILIDAD
                                  SOSTENIBLE Y A LA CONVIVENCIA CIUDADANA
                                </ol>
                                <a
                                  href="https://apiwebtm.com/uploads/VF_rv_EP_Y_ANALISIS_PERSONAL_EN_MISION_E_INSUMOS_2806772ec5.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF(rv) EP Y ANALISIS PERSONAL EN MISION E
                                  INSUMOS
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/INVITACION_2_6e7f7a3f3f.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  INVITACION
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/VF_rv_CONVOCATORIA_TM_LC_001_2026_PERSONAL_TEMPORAL_E_INSUMOS_ee36003b78.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF(rv) CONVOCATORIA TM-LC-001-2026 PERSONAL
                                  TEMPORAL E INSUMOS
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/ANEXO_10_TECNICO_ESPECIFICACIONES_LC_TM_001_2026_b1f73b912c.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ANEXO 10 TECNICO - ESPECIFICACIONES
                                  LC-TM-001-2026
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/F_CDP_188_SUMINISTRO_PERSONAL_2aba989818.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  F.CDP 188 - SUMINISTRO PERSONAL
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/VF_ANEXO_09_OFERECIMIENTO_ECONOMICO_LC_TM_001_2026_bb934329d7.xlsx"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF ANEXO 09 OFERECIMIENTO ECONOMICO
                                  LC-TM-001-2026
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/VF_ANEXO_12_PRESUPUESTO_OFICIAL_LC_TM_001_2026_44ed39f1cc.xlsx"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF ANEXO 12 PRESUPUESTO OFICIAL LC-TM-001-2026
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Resolucion_063_2026_Desierto_de_proceso_TM_LC_001_2026_fe324ccb76.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Resolucion 063-2026 - Desierto de proceso
                                  TM-LC-001-2026
                                </a>
                                <a 
  href="https://apiwebtm.com/uploads/ACTA_DE_AUDIENCIA_CIERRE_20260331150432162242_2_6a96d411fc.pdf"
  className="list-group-item list-group-item-action"
  target="_blank"
  rel="noreferrer"
>
  ACTA DE AUDIENCIA CIERRE 20260331150432162242
</a>
<a 
  href="https://apiwebtm.com/uploads/vf_RESPUESTAS_OBSERVACIONES_IA_TM_001_2026_f1b38c2d09.pdf"
  className="list-group-item list-group-item-action"
  target="_blank"
  rel="noreferrer"
>
  vf RESPUESTAS OBSERVACIONES IA-TM-001-2026
</a>
<a 
  href="https://apiwebtm.com/uploads/CONTRATO_PROCESO_IA_TM_001_202620260422160026165296_1_cee8d1859a.pdf"
  className="list-group-item list-group-item-action"
  target="_blank"
  rel="noreferrer"
>
  CONTRATO PROCESO IA TM 001 202620260422160026165296
</a>
<a 
  href="https://apiwebtm.com/uploads/POR_LA_CUAL_SE_CREA_EL_COMITE_DE_20260409095116163006_2_d6e32d4fc2.pdf"
  className="list-group-item list-group-item-action"
  target="_blank"
  rel="noreferrer"
>
  POR LA CUAL SE CREA EL COMITE DE 20260409095116163006
</a>
<a 
  href="https://apiwebtm.com/uploads/vf_ANEXO_10_Especificaciones_Tecnicas_1_a50fd5c0aa.pdf"
  className="list-group-item list-group-item-action"
  target="_blank"
  rel="noreferrer"
>
  vf ANEXO 10 Especificaciones Tecnicas
</a>
<a 
  href="https://apiwebtm.com/uploads/vf_vf_PLIEGO_DEFINITIVO_IA_TM_001_2026_final_1_945b32ba41.pdf"
  className="list-group-item list-group-item-action"
  target="_blank"
  rel="noreferrer"
>
  vf PLIEGO DEFINITIVO IA-TM-001-2026 final 1
</a>
<a 
  href="https://apiwebtm.com/uploads/ACTA_APERTURA_SOBRE_ECONOMICO_1_d26a0386bd.pdf"
  className="list-group-item list-group-item-action"
  target="_blank"
  rel="noreferrer"
>
  ACTA APERTURA SOBRE ECONOMICO
</a>
<a 
  href="https://apiwebtm.com/uploads/OFRECIMIENTO_ECONOMICO_1_032518c206.pdf"
  className="list-group-item list-group-item-action"
  target="_blank"
  rel="noreferrer"
>
  OFRECIMIENTO ECONOMICO
</a>
<a 
  href="https://apiwebtm.com/uploads/VF_ANEXO_12_PRESUPUESTO_OFICIAL_IA_TM_001_2026_1_e00259a501.xlsx"
  className="list-group-item list-group-item-action"
  target="_blank"
  rel="noreferrer"
>
  (.)VF ANEXO 12 PRESUPUESTO OFICIAL IA-TM-001-2026
</a>

                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTreeTwoDoce"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTreeTwoDoce"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTreeTwoDoce"
                            >
                              PROCESO LISTA CORTA TM-LC-002-2026
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTreeTwoDoce"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTreeTwoDoce"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <ol>
                                  <span> OBJETO: </span>
                                  PRESTACIÓN INTEGRAL DE OPERACIÓN LOGÍSTICA Y
                                  SUMINISTRO DE BIENES Y RECURSOS NECESARIOS
                                  PARA EL ADECUADO CUMPLIMIENTO DE LAS
                                  OBLIGACIONES A CARGO DE TRANSMETRO S.A.S. EN
                                  EL MARCO DEL CONTRATO INTERADMINISTRATIVO N.º
                                  AMB -CI-001- 2026, ORIENTADO A LA GERENCIA
                                  INTEGRAL DE LAS ESTRATEGIAS Y ACTIVIDADES
                                  REQUERIDAS POR EL ÁREA METROPOLITANA DE
                                  BARRANQUILLA COMO AUTORIDAD DE TRANSPORTE Y
                                  GESTOR CATASTRAL.
                                </ol>
                                <a
                                  href="https://apiwebtm.com/uploads/VF_ANEXO_09_OFRECIMIENTO_ECONOMICO_LC_TM_002_2026_03f4aef13a.xlsx"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF ANEXO 09 OFRECIMIENTO ECONOMICO
                                  LC-TM-002-2026
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/F_CDP_186_OPERACION_LOGISTICA_1_7198709d31.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  F.CDP 186 - OPERACION LOGISTICA
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/VF_ANEXO_10_TECNICO_ESPECIFICACIONES_LC_TM_002_2026_bbd3c070fe.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF ANEXO 10 TECNICO - ESPECIFICACIONES
                                  LC-TM-002-2026
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/VF_ANEXO_12_PRESUPUESTO_OFICIAL_LC_TM_002_2026_b1b23600c9.xlsx"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF ANEXO 12 PRESUPUESTO OFICIAL LC-TM-002-2026
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/VF_CONVOCATORIA_TM_LC_002_2026_OPERADOR_AMB_2c8fe14cb7.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF CONVOCATORIA TM-LC-002-2026 OPERADOR AMB
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/VF_EP_Y_ANALIS_DEL_SECTOR_1_c9c7720e0d.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF EP Y ANALIS DEL SECTOR
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/Invitacion_TM_LC_002_2026_dbc18e4550.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Invitación TM-LC -002-2026
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTreeTwoTHIRTEEN"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTreeTwoTHIRTEEN"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTreeTwoTHIRTEEN"
                            >
                              Proceso Lista Corta TM-LC-003 2026
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTreeTwoTHIRTEEN"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTreeTwoTHIRTEEN"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <ol>
                                  <span> OBJETO: </span>
                                  CONTRATAR LA PRESTACIÓN DE SERVICIOS INTEGRAL
                                  DE SUMINISTRO DE PERSONAL OPERATIVO, LOGÍSTICO
                                  Y PROFESIONAL, ASÍ COMO LA PROVISIÓN DE
                                  INSUMOS, MATERIAL PEDAGÓGICO Y ELEMENTOS
                                  NECESARIOS, PARA LA PLANIFICACIÓN, EJECUCIÓN,
                                  ACOMPAÑAMIENTO Y EVALUACIÓN DE CAMPAÑAS DE
                                  SOCIALIZACIÓN EN CULTURA CIUDADANA DIRIGIDAS A
                                  LOS DISTINTOS ACTORES VIALES EN LAS ESTACIONES
                                  DEL SISTEMA DE TRANSPORTE MASIVO TRANSMETRO
                                  S.A.S., CON EL FIN DE FOMENTAR COMPORTAMIENTOS
                                  SEGUROS, BUEN USO DE LA INFRAESTRUCTURA,
                                  APROPIACIÓN DEL SISTEMA Y PROMOCIÓN DE
                                  PRÁCTICAS QUE CONTRIBUYAN A LA MOVILIDAD
                                  SOSTENIBLE Y A LA CONVIVENCIA CIUDADANA
                                </ol>
                                <a
                                  href="https://apiwebtm.com/uploads/F_CDP_200_20d9431323.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  F.CDP 200
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/INVITACION_LISTA_CORTA_TM_LC_00320260305165231159382_c3ce825e6a.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  INVITACION LISTA CORTA TM LC
                                  00320260305165231159382
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/VF_ANEXO_12_PRESUPUESTO_OFICIAL_LC_TM_003_2026_1_e1abccbaa7.xlsx"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF ANEXO 12 PRESUPUESTO OFICIAL LC-TM-003-2026
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/VF_ANEXO_09_OFERECIMIENTO_ECONOMICO_LC_TM_003_2026_a8c0cdc242.xlsx"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF ANEXO 09 OFERECIMIENTO ECONOMICO
                                  LC-TM-003-2026
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/VF_ANEXO_10_ESPECIFICACIONES_TECNICASLC_TM_003_2026_1_3f1f147ae8.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF ANEXO 10 ESPECIFICACIONES
                                  TECNICASLC-TM-003-2026
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/VF_CONVOCATORIA_TM_LC_003_2026_PERSONAL_TEMPORAL_E_INSUMOS_1_a301b6b36e.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF CONVOCATORIA TM-LC-003-2026 PERSONAL
                                  TEMPORAL E INSUMOS
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/VF_EP_Y_ANALISIS_TM_LC_003_2026_d31d86d279.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF EP Y ANALISIS TM-LC-003-2026
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ACTA_CIERRE_788021858a.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ACTA CIERRE
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/ADENDA_No_1_PROCESO_LISTA_CORTA_TM_LC_001_2026_2_f038aeaa23.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ADENDA No. 1 PROCESO LISTA CORTA
                                  TM-LC-001-2026
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/EVALUACION_DEFINITIVA_20260316163745242461_1627346fa0.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACION DEFINITIVA
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/EVALUACION_PRELIMINAR_TECN_JURID_20260316163633242460_f2765c9f02.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACION PRELIMINAR TECN JURID
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/RESOLUCION_ADJUDICACION_TM_LC_003_2026_28c3415918.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  RESOLUCIÓN ADJUDICACIÓN TM-LC-003-2026
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingTreeTwoFOURTEEN"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseTreeTwoFOURTEEN"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseTreeTwoFOURTEEN"
                            >
                             Proceso Lista Corta LP-TM-004-2026

                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseTreeTwoFOURTEEN"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingTreeTwoFOURTEEN"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <ol>
                                  <span> OBJETO: </span>
                                  PRESTACIÓN DE SERVICIOS DE SUMINISTRO DE PERSONAL EN MISIÓN, A TRAVÉS DE UNA EMPRESA DE SERVICIOS TEMPORALES DEBIDAMENTE AUTORIZADA, 
                                  PARA ATENDER LAS NECESIDADES TEMPORALES DE APOYO OPERATIVO, LOGÍSTICO Y ADMINISTRATIVO DE TRANSMETRO S.A.S. DERIVADAS DEL INCREMENTO DE LA 
                                  DEMANDA DEL SISTEMA INTEGRADO DE TRANSPORTE MASIVO DURANTE LA TEMPORADA DE FESTIVIDADES DE FIN DE AÑO, EN LOS SIGUIENTES COMPONENTES: (I) APOYO
                                   A LA GESTIÓN DE RECAUDO A CARGO DE LA SUBGERENCIA DE OPERACIONES; Y (II) APOYO A LA EJECUCIÓN DE LAS CAMPAÑAS DE SOCIALIZACIÓN EN CULTURA 
                                   CIUDADANA QUE TRANSMETRO S.A.S. ADELANTE EN LAS ESTACIONES DEL SISTEMA CON OCASIÓN DE DICHA TEMPORADA, DIRIGIDAS A LOS DISTINTOS ACTORES VIALES,
                                    CON EL FIN DE FOMENTAR COMPORTAMIENTOS SEGUROS, EL BUEN USO DE LA INFRAESTRUCTURA, LA APROPIACIÓN DEL SISTEMA, LA MOVILIDAD SOSTENIBLE Y LA
                                     CONVIVENCIA CIUDADANA.
                                </ol>
                                <a
                                  href="https://apiwebtm.com/uploads/F_CDP_606_CONTRACION_DE_PERSONAL_EN_MISION_882ee4f23c.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  F.CDP 606 - CONTRACION DE PERSONAL EN MISION
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/ANEXO_12_PRESUPUESTO_OFICIAL_TM_LC_004_2026_7349ecdfb3.xlsx"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                 ANEXO 12 PRESUPUESTO OFICIAL TM LC-004-2026
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/VF_ANEXOS_13_MINUTA_DE_CONTRATO_TM_LC_004_2026_PERSONAL_TEMPORADA_DE_FIN_DE_ANO_10_Nov2026_551a7b77a9.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF - ANEXOS 13 - MINUTA DE CONTRATO TM-LC-004-2026 - PERSONAL TEMPORADA DE FIN DE AÑO -10Nov2026
                                </a>

                                 <a
                                  href="https://apiwebtm.com/uploads/VF_ANEXOS_CONVOCATORIA_TM_LC_004_2026_PERSONAL_TEMPORADA_DE_FIN_DE_ANO_10_Nov2026_d8dcb66acf.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF - ANEXOS CONVOCATORIA TM-LC-004-2026 - PERSONAL TEMPORADA DE FIN DE AÑO - 10Nov2026
                                </a>

                                 <a
                                  href="https://apiwebtm.com/uploads/VF_CONVOCATORIA_TM_LC_004_2026_PERSONAL_TEMPORADA_DE_FIN_DE_ANO_10_Nov2026_6916488c4b.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF - CONVOCATORIA TM-LC-004-2026 - PERSONAL TEMPORADA DE FIN DE AÑO - 10Nov2026
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/VF_INVITACION_LISTA_CORTA_TM_LC_004_2026_11_Nov2026_2b4c870134.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF - INVITACION LISTA CORTA TM - LC - 004 - 2026 - 11Nov2026
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/VF_ANEXO_09_OFERECIMIENTO_ECONOMICO_TM_LC_004_2026_47c7fa28f2.xlsx"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF ANEXO 09 OFERECIMIENTO ECONOMICO TM - LC - 004 -2026
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/VF_ANEXO_10_ESPECIFICACIONES_TECNICAS_TM_LC_004_2026_4c9ea6a528.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF ANEXO 10 - ESPECIFICACIONES TECNICAS TM - LC - 004 - 2026
                                </a>

                                
                                <a
                                  href="https://apiwebtm.com/uploads/VF_AS_Y_EP_SUMINISTRO_DE_PERSONAL_TEMPORADA_DE_NAVIDAD_9_Nov2026_53ab2680fc.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF -AS Y EP - SUMINISTRO DE PERSONAL - TEMPORADA DE NAVIDAD - 9Nov2026
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/RESPUESTA_OBSERVACIONES_TERMINOS_DE_LA_CONVOATORIA_INVITACION_CON_LISTA_CORTA_TM_004_2026_1_repaired_48e47310f4.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                 RESPUESTA OBSERVACIONES TERMINOS DE LA CONVOATORIA INVITACIÓN CON LISTA CORTA TM-004-2026 
                                </a>

                                <a
                                  href="https://apiwebtm.com/uploads/Observaciones_presentada_por_TEMPO_TRABAJO_SAS_7cdfbb26ac.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                   OBSERVACIONES  PRESENTADA  POR  TEMPO TRABAJO SAS
                                </a>
                                   <a
                                  href="https://apiwebtm.com/uploads/ACTA_DE_CIERRE_PRESENTACION_DE_OFERTA_d63c8052e1.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  ACTA  DE  CIERRE PRESENTACION DE OFERTA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/RESOLUCION_219_2026_COMITE_EVALUA_20261119100811187060_1_5c5dc6e853.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  RESOLUCION 219-2026COMITE
                                </a>
                                 <a
                                  href="https://apiwebtm.com/uploads/VF_INFORME_PRELIMINAR_EVALUACION_TECNICO_TM_LC_004_2026_d09558b19a.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  VF - INFORME PRELIMINAR EVALUACION TECNICO - TM - LC - 004
                                </a>
                                 <a
                                  href="https://apiwebtm.com/uploads/EVALUACION_JURIDICA_b923cf0a15.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  EVALUACION JURIDICA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Comunicacin_Externa_3_Solicitud_de_Subsanacion_1_da320af8b7.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                 Comunicación   solicitud  de  subsanación
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Respuesta_Subsanacion_Troya_Tempo_1_2308671257.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                 Respuestas de subsanación
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/VF_INFORME_DE_EVALUACION_DEFINITIVO_TM_LC_004_2026_23_Nov2026_1_84ed1fd359.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                 Informe  evaluación  definitivo
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/VF_INFORME_DE_EVALUACION_TECNICA_DEFINITIVO_TM_LC_004_2026_23_Nov2026_2_1_d842845139.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                 Informe evaluación técnica
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Respuesta_Subsanacion_Troya_Tempo_1_203115760e.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                 Resolución adjudicación
                                </a>
                                 <a
                                  href="https://apiwebtm.com/uploads/CONTRATO_TM_LC_004_2026_TROYA_20261123171629187436_3_1_51dfa33606.pdf"
                                  className="list-group-item list-group-item-action"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                 contrato
                                </a>

                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingThreeThree"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseThreeThree"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseTrheeThree"
                    >
                      3.3 Publicación de la ejecución de los contratos
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseThreeThree"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingThreeThree"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <a
                          href="https://apiwebtm.com/uploads/Relacion_de_Contratos_2023_aff34af580.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          2023
                        </a>

                        <li className="list-group-item list-group-item-action ">
                          2024
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/RELACION_DE_CONTRATOS_2024_1_10be7ca86c.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Relacion de contratos 2024 1
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/RELACION_DE_CONTRATOS_2024_1496944e10.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Relacion de contratos 2024
                            </a>{' '}
                          </div>
                        </li>
                        <a
                          href="https://apiwebtm.com/uploads/Contratos_Primer_Trimestre_de_2025_63900465b3.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          2025
                        </a>
                         <a
                          href="https://apiwebtm.com/uploads/Contratacion_enero_a_marzo_2026_aeb84be863.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          2026
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingThreeFour"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseThreeFour"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseThreeFour"
                    >
                      3.4 Manual de contratación
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseThreeFour"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingThreeFour"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <a
                          href="https://apiwebtm.com/uploads/MANUAL_DE_CONTRATACION_acdfa53af4.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Manual de contratación
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/Resolucion_Creacion_Comite_de_Contratacion_1_d8c37d11f7.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Resolución-Creación Comité de Contratación
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/Manual_de_Contratacion_Resolucion_No_037_2024_0e17bc1692.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Manual de contratación - Resolucion No.037-2024
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/MODIFICACION_MANUAL_DE_CONTRATACION_RESOL_160_2025_1_772c497abe.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Modificacion manual de contratación resol 280 2025
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingThreeFive"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseThreeFive"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseThreeFive"
                    >
                      3.5 Formatos o modelos de contratos o pliegos tipo
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseThreeFive"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingThreeFive"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <a
                          href="https://apiwebtm.com/uploads/BASE_DE_DATOS_PROVEEDORES_43ee0d81b7.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Base de datos de proveedores
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/FORMATO_REGISTRO_DE_PROVEEDORES_VERSION_3_2_4_c19285be69.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Formato registro de proveedores
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* 4. Planeación */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="panelsStayOpen-headingFour">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#panelsStayOpen-collapseFour"
              aria-expanded="false"
              aria-controls="panelsStayOpen-collapseFour"
            >
              4. Planeación, Presupuesto e Informes
            </button>
          </h2>
          <div
            id="panelsStayOpen-collapseFour"
            className="accordion-collapse collapse"
            aria-labelledby="panelsStayOpen-headingFour"
          >
            <div className="accordion-body">
              <div className="accordion-item">
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingFourOne"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseFourOne"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseFourOne"
                    >
                      4.1 Presupuesto general de ingresos
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseFourOne"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingFourOne"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <li className="list-group-item list-group-item-action ">
                          2015
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/presupuesto_2015_76f854956f.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Presupuesto
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Estados_Financieros_2015_2014_Dictaminados_64d68de4e8.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Estados financieros
                            </a>{' '}
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2016
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Presupuesto_de_Ingresos_y_Gastos_Vigencia_Fiscal_2016_b336323fe7.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Presupuesto
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Estados_Financieros_2016_2015_Dictaminados_a54bc3390a.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Estados financieros
                            </a>{' '}
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2017
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Presupuesto_2017_1_3709439ce9.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Presupuesto
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Estados_Financieros_2017_2016_Dictaminados_d0500802c5.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Estados financieros
                            </a>{' '}
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2018
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Presupuesto_2018_b92dfec323.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Presupuesto
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Estados_Financieros_2018_2017_Dictaminados_dde5d222b6.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Estados financieros
                            </a>{' '}
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2019
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Presupuesto_2019_1438463928.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Presupuesto
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Estados_Financieros_2019_2018_Dictaminados_9ca84f44b9.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Estados financieros
                            </a>{' '}
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2020
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Presupuesto_TM_Corte_Junio_30_de_2020_3a5e7ea210.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Presupuesto
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Estados_Financieros_Transmetro_2020_2019_312a544bda.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Estados financieros
                            </a>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2021
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Ppto_vigencia_2021_5174ee205d.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Presupuesto
                            </a>
                            {/* <a
                              href="https://apiwebtm.com/uploads/Estado_Financiero_2021_658497eaa2.7z"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Estados financieros
                            </a> */}
                            <li className="list-group-item list-group-item-action ">
                              Estados financieros
                              <div className="list-group">
                                <a
                                  href="https://apiwebtm.com/uploads/ESTADO_DE_CAMBIO_EN_EL_PATRIMONIO_1_606d8a6924.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Estado de cambio en el patrimonio
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ESTADO_DE_FLUJO_DE_EFECTIVO_6dbf659500.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Estado de flujo de efectivo
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ESTADO_DE_RESULTADOS_Y_ESTADO_DE_RESULTADO_INTEGRAL_1_b9c59745e7.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Estado de resultados y estado de resultado
                                  integral
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/ESTADO_DE_SITUACION_FINANCIERA_f530513659.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Estado de situación financiera
                                </a>
                              </div>
                            </li>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2022
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Ppto_vigencia_2022_b1eaf21bfe.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Presupuesto
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Estados_Financieros_Transmetro_2022_2021_1_53ee12f1a8.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Estados financieros
                            </a>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2023
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Presupuesto_Ingresos_y_Gastos_2023_1_e6146ecd5e.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Presupuesto
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Estados_Financieros_2023_2022_10efd08429.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Estados Financieros 2023-2022
                            </a>
                            {/*    <a
                              href="https://apiwebtm.com/uploads/Estado_Financiero_2021_658497eaa2.7z"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Estados financieros
                            </a> */}
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2024
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Presupuesto_de_Ingresos_y_Gastos_2024_d50a3fa428.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Presupuesto de Ingresos y Gastos 2024
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/EEFF_FINACIEROS_2024_2023_06b077dd73.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              EEFF Financieros 2024-2023
                            </a>
                          </div>
                        </li>
                         <li className="list-group-item list-group-item-action ">
                          2025
                          <div className="list-group">
                          <a
                          href="https://apiwebtm.com/uploads/PROYECTO_DE_PRESUPUESTO_VIGENCIA_2025_801b4c3a41.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                         
                          Proyecto de Presupuesto Vigencia 2025
                        </a>
                            <a
                              href="https://apiwebtm.com/uploads/Estados_Financieros_Transmetro_2025_2024_be6531f63a.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Estados Financieros Transmetro 2025-2024
                            </a>
                           
                          </div>
                        </li>
                        
                        <a
                          href="https://apiwebtm.com/uploads/PRESUPUESTO_VIGENCIA_2026_f2e752b67d.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          2026
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingFourTwo"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseFourTwo"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseFourTwo"
                    >
                      4.2 Ejecución presupuestal
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseFourTwo"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingFourTwo"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <li className="list-group-item list-group-item-action ">
                          2015
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Ejec_Presupuestal_Diciembre_31_2015_b4413c74d2.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Ejecución Presupuestal
                            </a>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2016
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Ejec_Presupuestal_Diciembre_31_2016_d02d8bd0f3.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Ejecución Presupuestal
                            </a>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2017
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Ejec_Presupuestal_Diciembre_31_2017_abe61f2a9d.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Ejecución Presupuestal
                            </a>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2018
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Ejec_Presupuestal_Diciembre_31_2018_3acbe6490e.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Ejecución Presupuestal
                            </a>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2019
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Ejec_Presupuestal_Diciembre_31_2019_29729d3165.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Ejecución Presupuestal
                            </a>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2020
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Ejec_Presupuestal_Diciembre_31_2019_29729d3165.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Ejecución Presupuestal
                            </a>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2021
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Ejec_Pptal_corte_Diciembre_2021_63f8b98457.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Ejecución Presupuestal
                            </a>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2022
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Ejecucion_de_Ingresos_y_Gastos_vigencia_2022_b4fd32ed04.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Ejecución Presupuestal
                            </a>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2023
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Ejecucion_Ingresos_y_Gastos_Enero_Diciembre_2023_4955729658.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Ejecución Presupuestal
                            </a>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2024
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/12_Ejecucion_diciembre_2024_presentacion_001b908ad5.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Ejecución Presupuestal
                            </a>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2025
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Ejecucion_Ingresos_y_Gastos_2025_96dc334764.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                            Ejecución Presupuestal

                            </a>
                          </div>
                        </li>
                      <li className="list-group-item list-group-item-action ">
                          2026
                          <div className="list-group">
                          <a
                              href="https://apiwebtm.com/uploads/INGRESOS_Y_GASTOS_ENERO_ENERO_2026_adb825f947.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                         Ingresos Y Gastos Enero - Enero 2026
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/INGRESOS_Y_GASTOS_ENERO_FEBRERO_2026_c511c6bc93.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                          Ingresos Y Gastos Enero - Febrero 2026

                            </a>
                              <a
                              href="https://apiwebtm.com/uploads/INGRESOS_Y_GASTOS_ENERO_MARZO_2026_079d490d1f.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                          Ingresos Y Gastos Enero - Marzo 2026

                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/INGRESOS_Y_GASTOS_2026_ENERO_ABRIL_2026_0fae6a0b93.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                          Ingresos Y Gastos Enero - Abril 2026

                            </a>
                              
                              
                            
                             <a
                              href="https://apiwebtm.com/uploads/INGRESOS_Y_GASTOS_2026_ENERO_MAYO_2026_80d452bbbe.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                          Ingresos Y Gastos Enero - Mayo 2026

                            </a>
                              <a
                              href="https://apiwebtm.com/uploads/INGRESOS_Y_GASTOS_ENERO_JUNIO_2026_9d8e7081a6.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                          Ingresos Y Gastos Enero - Junio 2026

                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/INGRESOS_Y_GASTOS_ENERO_JULIO_2026_085939c2c9.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                          Ingresos Y Gastos Enero - Julio 2026

                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/INGRESOS_Y_GASTOS_ENERO_AGOSTO_2026_5e5518b10f.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                          Ingresos Y Gastos Enero - Agosto 2026

                            </a>
                             <a
                              href="https://apiwebtm.com/uploads/INGRESOS_Y_GASTOS_ENERO_SEPTIEMBRE_2026_f46a839c92.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                          Ingresos Y Gastos Enero - Septiembre 2026

                            </a>
                             
                          </div>
                        </li>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingFourThree"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseFourThree"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseFourThree"
                    >
                      4.3 Plan de Acción
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseFourThree"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingFourThree"
                  >
                    <div className="accordion-body">
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourThreeOne"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourThreeOne"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourThreeOne"
                          >
                            Plan Estratégico de Gestión de TI (PETI)
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourThreeOne"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourThreeOne"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/PETI_TM_2019_eba000134b.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PETI_TM_V2_2020_0db4b7ded7.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PETI_TM_2021_3f6c5adc66.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PETI_TM_V3_c815e527a7.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PETI_TM_2024_Nuevo_adc71891e5.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2024
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PETI_2024_2027_3e4443b63b.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2025
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PETI_TM_V3_5e71c37127.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2026
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourThreeTwo"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourThreeTwo"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourThreeTwo"
                          >
                            Plan de Tratamiento de Riesgos de Seguridad y
                            Privacidad de la Información
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourThreeTwo"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourThreeTwo"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Tratamiento_de_riesgos_de_seguridad_y_privacidad_de_la_informacion_2019_eef50969cd.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Tratamiento_de_riesgos_de_seguridad_y_privacidad_de_la_informacion_2020_98abb6812c.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Tratamiento_de_riesgos_de_seguridad_y_privacidad_de_la_informacion_TM_2021_d75ae051cf.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Tratamiento_de_riesgos_de_seguridad_y_privacidad_de_la_informacion_TM_2022_396431b4fe.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Tratamiento_de_riesgos_de_seguridad_y_privacidad_de_la_informacion_TM_V3_2032fc4a8c.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2024
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PLAN_DE_TRATAMIENTO_DE_RIESGOS_DE_SEGURIDAD_Y_PRIVACIDAD_DE_LA_INFORMACION_ea4f3d75b1.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2025
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Tratamiento_de_riesgos_de_seguridad_y_privacidad_de_la_informacion_TM_V3_3a39b3d2b6.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2026
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourThreeThree"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourThreeThree"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourThreeThree"
                          >
                            Plan de Seguridad y Privacidad de la Información
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourThreeThree"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourThreeThree"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Seguridad_y_Privacidad_de_la_Informacion_57d0d16c4f.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Seguridad_y_Privacidad_de_la_Informacion_2020_d52f4a334e.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Seguridad_y_Privacidad_de_la_Informacion_2021_d490004a48.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Seguridad_y_Privacidad_de_la_Informacion_2022_812356b358.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Seguridad_y_Privacidad_de_la_Informacion_V3_50ce0e8790.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2024
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PLAN_DE_SEGURIDAD_Y_PRIVACIDAD_DE_LA_INFORMACION_caae962cb7.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2025
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Seguridad_y_Privacidad_de_la_Informacion_V3_e735655604.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2026
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourThreeFour"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourThreeFour"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourThreeFour"
                          >
                            Plan Anticorrupción y de Atención al Ciudadano /
                            Programa de Transparencia y Ética Pública
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourThreeFour"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourThreeFour"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              {/* <a
                                href="https://apiwebtm.com/uploads/Plan_Anticorrupcion_2019_51b41126c7.7z"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a> */}
                              <li className="list-group-item list-group-item-action ">
                                2019
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/MAPA_DE_RIESGOS_ANTICORRUPCION_2019_9c810c5e01.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Mapa de riesgos anticorrupción
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Plan_Anticorrupcion_2019_3f9bb126f7.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Plan anticorrupción
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Seguimiento_al_Plan_Anticorrupcion_2019_a2380ae82b.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Seguimiento al plan anticorrupción
                                  </a>
                                </div>
                              </li>
                              {/* <a
                                href="https://apiwebtm.com/uploads/Plan_Anticorrupcion_2020_c3219a628f.7z"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a> */}
                              <li className="list-group-item list-group-item-action ">
                                2020
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/MAPA_DE_RIESGOS_2020_01a3713282.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Mapa de riesgos
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Seguimiento_al_Plan_Anticorrupcion_2020_1_ca1c8a21ff.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Seguimiento al Plan Anticorrupción 2020
                                  </a>

                                  {/* <a
                              href="https://apiwebtm.com/uploads/Seguimiento_al_Plan_Anticorrupcion_2020_c90d74c627.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                            Seguimiento al plan anticorrupción
                            </a> */}
                                </div>
                              </li>
                              {/* <a
                                href="https://apiwebtm.com/uploads/Plan_Anticorrupcion_2021_674c09de45.7z"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a> */}
                              {/* <a
                                href="https://apiwebtm.com/uploads/MATRIZ_DE_RIESGO_COMPILADA_d26703eae4.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a> */}
                              <li className="list-group-item list-group-item-action ">
                                2021
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/MATRIZ_DE_RIESGO_COMPILADA_d26703eae4.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Matriz de riesgo
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/SEGUIMIENTO_PLAN_ANTICORRUPCION_VIG_2021_2d30d9685f.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Seguimiento Plan Anticorrupción vig 2021
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2022
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Plan_Anticorrupcion_2022_855ecbd179.docx"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Plan Anticorrupción 2022
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Mapa_de_riesgo_institucional_02d4397048.xlsx"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Mapa de riesgo institucional
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Seguimiento_Mapa_de_riesgo_institucional_vig_2022_35a2cdf851.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Seguimiento Mapa de riesgo institucional vig
                                    2022
                                  </a>
                                </div>
                              </li>
                              {/* <a
                                href="https://apiwebtm.com/uploads/Plan_Anticorrupcion_2023_f5b512c841.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2023
                              </a> */}

                              <li className="list-group-item list-group-item-action ">
                                2023
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Plan_Anticorrupcion_2023_f5b512c841.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Plan anticorrupción 2023
                                  </a>

                                  <a
                                    href="https://apiwebtm.com/uploads/SEGUIMIENTO_DIC_31_Plan_Anticorrupcion_2023_1_388cd6bfd0.xlsx"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Seguimiento Plan Anticorrupción 2023
                                  </a>
                                </div>
                              </li>

                              <li className="list-group-item list-group-item-action ">
                                2024
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Plan_Anticorrupcion_2024_045806a27e.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Plan Anticorrupción 2024
                                  </a>

                                  <a
                                    href="https://apiwebtm.com/uploads/Primer_seguimiento_Plan_Anticorrupcion_2024_878c0de4d9.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Seguimiento Plan Anticorrupción 2024
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/SEGUIMIENTO_INSTITUCIONAL_PLAN_ANTICORRUPCION_AGOSTO_2024_97e14f9172.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Segundo Seguimiento institucional plan
                                    anticorrupción agosto 2024
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_DE_MEDICION_DEL_PLAN_ANTICORRUPCION_AGOSTO_2024_69f3956407.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe de Medición del Plan Anticorrupción
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/SEGUIMIENTO_PLAN_ANTICORRUPCION_DICIEMBRE_2024_0eb1e30e16.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Seguimiento plan anticorrupción diciembre
                                    2024
                                  </a>
                                </div>
                              </li>

                              <li className="list-group-item list-group-item-action ">
                                2025
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Programa_de_Transp_y_Etica_Publica_PTEP_5f46e77912.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Programa De Transparencia Y Ética Pública
                                  </a>

                                  <a
                                    href="https://apiwebtm.com/uploads/1_Monitoreo_Programa_de_Transparencia_y_etica_publica_37d82b7299.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    1° Monitoreo Programa de Transparencia y
                                    etica pública
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/2do_Monitoreo_Programa_de_Transparencia_y_etica_publica_7291531e6d.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    2do Monitoreo Programa de Transparencia y
                                    ética pública
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/TERCER_INFORME_MONITOREO_PTEP_A_DIC_2025_df9d34a2b8.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Tercer Informe Monitoreo PTEP a dic 2025
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2026
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/PRIMER_INFORME_MONITOREO_PTEP_A_ABRIL_2026_3388a5939d.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    1° Informe Monitoreo PTEP a abril 2026
                                  </a> 
                                  <a
                                    href="https://apiwebtm.com/uploads/SEGUNDO_INFORME_MONITOREO_PTEP_A_AGOSTO_2026_74463e055e.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    2° Informe Monitoreo PTEP a agosto 2026
                                  </a> 
                                </div>
                              </li>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Plan de Accion */}
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourThreeFive"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourThreeFive"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourThreeFive"
                          >
                            Plan de Acción
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourThreeFive"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourThreeFive"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/EVALUACION_PLAN_DE_ACCION_2014_TRANSMETRO_S_A_S_b5a9da6a41.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2014
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_accion_2015_5434533149.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2015
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_accion_Transmetro_2017_80860e606f.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2017
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/2019_ae36fd9baa.7z"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/2020_a4d2e0dd88.7z"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/2021_74156714ba.7z"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_accion_2022_209f4a33b2.zip"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                              {/* <a
                                href="https://apiwebtm.com/uploads/Plan_de_accion_consolidado_de_Gestion_y_MIPG_1cc7758aa3.rar"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2023
                              </a> */}
                              {/* <a
                                href="https://apiwebtm.com/uploads/Plan_de_Accion_2024_compilado_49121c8a8a.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2024
                              </a> */}
                              <li className="list-group-item list-group-item-action ">
                                2023
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Plan_de_Accion_2023_Consolidado_MIPG_42ef0bb7a7.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Plan de Acción 2023 Consolidado MIPG
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/plan_de_accion_2023_consolidado_de_gestion_bae7775d65.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Plan de acción 2023 consolidado de gestión
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/2do_sgto_Consolidado_6dbace937d.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    2do sgto Consolidado
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Sgto_final_Plan_de_Accion_2023_72f57b83f7.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Sgto final Plan de Acción 2023
                                  </a>
                                </div>
                              </li>

                              <li className="list-group-item list-group-item-action ">
                                2024
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Plan_de_Accion_2024_compilado_49121c8a8a.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Plan de Acción 2024 Compilado
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/1er_sgto_2024_Compilado_ca76338cf5.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Primer seguimiento Compilado
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/2do_sgto_Planes_de_Accion_2024_Compilado_70a4f5d506.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    2do seguimiento compilado Gestión
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/2do_sgto_Planes_de_Accion_2024_Compilado_MIPG_f049df89b1.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    2do seguimiento compilado MIPG
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/SEGUIMIENTO_PLAN_DE_ACCION_GESTION_VIG_2024_CONTROL_INTERNO_6768e76839.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Seguimiento plan de acción gestión Vig 2024
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/SEGUIMIENTO_PLAN_DE_ACCION_MIPG_VIG_2024_CONTROL_INTERNO_814501cc42.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Seguimiento plan de acción MIPG vig 2024
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2025
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Plan_de_Accion_2025_Compilado_a2c545d41a.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Plan de Acción 2025 Compilado
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Plan_de_Accion_2025_Compilado_Gestion_b46db0138c.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Plan de Acción 2025 Compilado Gestión
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Formato_de_seguimiento_al_plan_de_accion_1_cb3b2402b6.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Formato de seguimiento al plan de acción 1
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Formato_de_seguimiento_al_plan_de_accion_1_1_0eb8ce0a92.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Formato de seguimiento al plan de acción 1.1
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/2do_sgto_compilado_f1e9524c06.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    2do seguimiento al Plan de Acción 2025
                                  </a>
                                </div>
                              </li>

                               <li className="list-group-item list-group-item-action ">
                                2026
                                <div className="list-group">
                                    <a
                                href="https://apiwebtm.com/uploads/Plan_de_Accion_2026_compilado_9de9cca390.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Plan de Acción 2026 Compilado
                              </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Primer_segumiento_Plan_de_Accion_2026_DEF_compilado_fdc0c727bf.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Formato de seguimiento a plan 1
                                  </a>

                                </div>
                              </li>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Plan estrategico talento humano */}
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourThreeSix"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourThreeSix"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourThreeSix"
                          >
                            Plan estratégico de talento humano
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourThreeSix"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourThreeSix"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/PLAN_ESTRATRATEGICO_DE_TALENTO_HUMANO_2019_d45112595e.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_Estrategico_Talento_Humano_2020_5b3c6537cb.zip"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PLAN_ESTRATEGICO_DE_TALENTO_HUMANO_2021_f25e42d1e2.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PLAN_ESTRATEGICO_DE_TALENTO_HUMANO_2022_1_31c86e8820.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PLAN_ESTRATEGICO_DE_TALENTO_HUMANO_2023_765fc69e0d.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2023
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PLAN_ESTRATEGICO_DE_TALENTO_HUMANO_2024_a9e4c40f74.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2024
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PLAN_ESTRATEGICO_DE_TALENTO_HUMANO_2025_b49e6260e4.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2025
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PLAN_ESTRATEGICO_DE_TALENTO_HUMANO_2026_82ad945ee1.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2026
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Plan de seguridad y salud en el trabajo */}
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourThreeSeven"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourThreeSeven"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourThreeSeven"
                          >
                            Plan de seguridad y salud en el trabajo
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourThreeSeven"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourThreeSeven"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/PLAN_DE_TRABAJO_SGSST_2019_7c39a8fdb0.xlsx"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_SGSST_2020_ae2c19b402.zip"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PLAN_DE_SEGURIDAD_Y_SALUD_EN_EL_TRABAJO_2021_TRANSMETRO_0cba4dcb1d.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PLAN_DE_SEGURIDAD_Y_SALUD_EN_EL_TRABAJO_2022_TRANSMETRO_V4_1_bea677cb5b.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PLAN_DE_SEGURIDAD_Y_SALUD_EN_EL_TRABAJO_2023_TRANSMETRO_V5_1_f954c6a36a.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2023
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PLAN_DE_SEGURIDAD_Y_SALUD_EN_EL_TRABAJO_2024_TRANSMETRO_V6_2_ef55e1716b.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2024
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PLAN_DE_TRABAJO_SGSST_2025_TRANSMETRO_a98d7367ec.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2025
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PLAN_DE_TRABAJO_SGSST_2026_TRANSMETRO_a043253935.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2026
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Plan institucional de capacitación  */}
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourThreeEigth"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourThreeEigth"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourThreeEigth"
                          >
                            Plan institucional de capacitación
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourThreeEigth"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourThreeEigth"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/PIC_2016_139fe065f7.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2016
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PIC_2017_398432ac8f.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2017
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PIC_2018_3e28089613.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2018
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PIC_2019_ceb13beda0_84b9058d53.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PIC_2020_6eccefd266.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PIC_Plan_Institucional_de_Capacitacion_2021_8a74c1e35c.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PIC_Plan_Institucional_de_Capacitacion_2022_1_dd4a7cd852.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PIC_Plan_Institucional_de_Capacitacion_2023_ca4a765400.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2023
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PIC_Plan_Institucional_de_Capacitacion_2024_340b1a1d2d.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2024
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PIC_Plan_Institucional_de_Capacitacion_2025_cbde8a2fe6.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2025
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PIC_Plan_Institucional_de_Capacitacion_2026_1_7aa877d02f.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2026
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/*  Plan de bienestar laboral, social y de incentivos */}
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourThreeNine"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourThreeNine"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourThreeNine"
                          >
                            Plan de bienestar laboral, social y de incentivos
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourThreeNine"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourThreeNine"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Bienestar_Social_y_De_Incentivos_2015_2016_713f4848bd.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2015 - 2016
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Bienestar_Laboral_Social_y_de_Incentivos_2017_479316a0fb.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2017
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Bienestar_Laboral_Social_y_de_Incentivos_2018_33d0f02cda.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2018
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Bienestar_Laboral_Social_y_de_Incentivos_2019_6a2be0a5b7.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/plan_institucional_de_bienestar_social_y_de_Incentivos_2020_8b5b4328c7.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Bienestar_Laboral_Social_y_de_Incentivos_2021_98424ab2ed.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PIC_Plan_Institucional_de_Capacitacion_2022_1_2442c07bc0.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Bienestar_Laboral_Social_y_de_Incentivos_2023_ec41052d85.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2023
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Bienestar_Laboral_Social_y_de_Incentivos_2024_4cf2953165.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2024
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Bienestar_Laboral_Social_y_de_Incentivos_2025_3a52bd89fd.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2025
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_de_Bienestar_Laboral_Social_2026_bea3de30ad.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2026
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Programa de gestión doumental */}
                     
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourThreefifteen"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourThreefifteen"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourThreefifteen"
                          >
                            Plan Anual de Auditoría
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourThreefifteen"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourThreefifteen"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/DAFP_Matriz_plan_Anual_de_Auditoria_2026_TRANSMETRO_c3a658ddc9.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2026
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingFourFour"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseFourFour"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseFourFour"
                    >
                      4.4 Proyectos de Inversión
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseFourFour"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingFourFour"
                  >
                    <div className="accordion-body">
                      <p>
                        {' '}
                        Transmetro no está obligado a publicar por ser entidad
                        Industrial y Comercial del Estado{' '}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingFourFive"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseFourFive"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseFourFive"
                    >
                      4.5 Informes de empalme
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseFourFive"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingFourFive"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <a
                          href="https://apiwebtm.com/uploads/Informe_de_empalme_AOC_deb4a92393.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Agosto 10 de 2010
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/Informe_de_Emplame_MFA_2d3b5f3375.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Noviembre 25 de 2015
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/Informe_de_Empalme_R_R_R_03fe81362b.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Febrero 17 de 2020
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/26_de_enero_de_2024_ad21729686.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          26 de enero de 2024
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/15_de_mayo_de_2025_47167f439f.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          15 de mayo de 2025
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/Informe_de_Empalme_Liliana_Rosales_VF_1_48_2_a90e3aea1d.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                           23 abril de 2026
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingFourSix"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseFourSix"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseFourSix"
                    >
                      4.6 Información pública y/o relevante
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseFourSix"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingFourSix"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <p>
                          Transmetro No está obligado a rendir informes ante la
                          Superintendencia Financiera ni la Superintendencia de
                          Sociedades.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* 4.7 Informes de gestión, evaluación y auditoria */}
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingFourSeven"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseFourSeven"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseFourSeven"
                    >
                      4.7 Informes de gestión, evaluación y auditoria
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseFourSeven"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingFourSeven"
                  >
                    <div className="accordion-body">
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourSevenOne"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourSevenOne"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourSevenOne"
                          >
                            4.7.1 Informes de gestión
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourSevenOne"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourSevenOne"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/Informe_de_Gestion_2015_f5837babb9.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2015
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Informe_de_Gestion_2016_88dd0b2396.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2016
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Informe_de_Gestion_2017_f619524e75.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2017
                              </a>

                              <a
                                href="https://apiwebtm.com/uploads/Informe_de_Gestion_2018_74b4fda66a.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2018
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Informe_de_Gestion_2019_8e2e40b1a1.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a>

                              <a
                                href="https://apiwebtm.com/uploads/Informe_de_Gestion_2020_c2c7aae2e2.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Informe_de_Gestion_2021_1a1bb95542.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Informe_de_Gestion_2022_d0f3fdda11.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Informe_de_Gestion_2020_2023_973fb94112.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2023
                              </a>
                              <li className="list-group-item list-group-item-action ">
                                2024
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Informe_de_Gestion_Transmetro_2024_1_4d409ec85c.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    {' '}
                                    Informe de Gestion Transmetro 2024
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Informe_de_Gestion_2024_TMO_1_1_de3c1f2d27.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    {' '}
                                    Informe de Gestión 2024 TMO
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2025
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Informe_de_Gestion_Transmetro_2025_c59e401a92.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    {' '}
                                   Informe de Gestión Transmetro 2025
                                  </a>
                                 
                                </div>
                              </li>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingThreeSevenTwo"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseThreeSevenTwo"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseThreeSevenTwo"
                          >
                            4.7.2 Informes de rendicion de cuentas ante
                            contraloria
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseThreeSevenTwo"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingThreeSevenTwo"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/RADICADO_REND_CTA_CDB_201702_341a636672.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2017
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/RADICADO_REND_CTA_CDB_201802_640e4a32bc.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2018
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/RADICADO_REND_CTA_CDB_201902_b4752f9a44.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/RADICADO_REND_CTA_CDB_202002_8a4faf5cce.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/RADICADO_REND_CTA_CDB_202102_d2c0743eb4.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/RAD_CDB_2022_2_6b49514f03.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/RAD_CDB_2023_2_bc5afde790.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2023
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/EVIDENCIA_REPORTE_INFORME_SIA_Vig_2025_1cbaabc379.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2025
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourSevenThree"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourSevenThree"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourSevenThree"
                          >
                            4.7.3 informe de rendicion de cuentas a la
                            ciudadania
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourSevenThree"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourSevenThree"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/Rendicion_de_cuenta_2016_a6443801cf.rar"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Rendición de Cuentas – Vigencia 2016
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Rendicion_de_cuenta_2017_142d137573.rar"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Rendición de Cuentas – Vigencia 2017
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Rendicion_de_cuenta_2018_856dffcb26.rar"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Rendición de Cuentas – Vigencia 2018
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Rendicion_de_cuenta_21_84f4aadfa7.rar"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Rendición de Cuentas – Vigencia 2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Redincion_de_cuenta_2022_463a33ad75.rar"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Rendición de Cuentas – Vigencia 2022
                              </a>
                              <li className="list-group-item list-group-item-action ">
                                Rendición de Cuentas – Vigencia  2020 - 2023
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Alcaldia_balance_de_resultados_2020_2023_06d5966c7c.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Alcaldía balance de resultados 2020-2023
                                  </a>
                                  <a
                                    href="https://www.barranquilla.gov.co/transparencia/planeacion/informes-de-gestion-evaluacion-y-auditoria/informe-de-rendicion-de-cuentas-a-los-ciudadanos/rendicion-de-cuentas-2020-2023"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Rendición de Cuentas 2020 – 2023
                                    (barranquilla.gov.co).
                                  </a>
                                  <a
                                    href="https://survey123.arcgis.com/share/cd7691b04eaa4ad288d9b7bed907cf67"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Formulario de Participación Rendición de
                                    Cuentas 2020-2023 (arcgis.com).
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Rendicion_de_Cuentas_Informe_preliminar_de_Transmetro_78ccbc4124.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Rendición de Cuentas - Informe preliminar de
                                    Transmetro
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                Rendición de Cuentas – Vigencia 2024
                                <div className="list-group">
                                  <a
                                    href="https://barranquilla.gov.co/transparencia/participa/rendicion-de-cuentas"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Espacio para que la ciudadanía postule
                                    temáticas
                                  </a>

                                  <a
                                    href="https://barranquilla.gov.co/wp-content/uploads/2025/08/estrategia-comunicacion-rendicion-cuentas.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Estrategia de comunicación para la rendición
                                    de cuentas
                                  </a>
                                  <a
                                    href="https://barranquilla.gov.co/transparencia/planeacion/informes-de-gestion-evaluacion-y-auditoria/informe-de-rendicion-de-cuentas-a-los-ciudadanos"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe de gestión 2024 a los ciudadanos –
                                    Alcaldía de Barranquilla, Distrito Especial,
                                    Industrial y Portuario
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Informe_de_Gestion_Transmetro_2024_1_4d409ec85c.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    {' '}
                                    Informe de Gestion Transmetro 2024
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Informe_de_Gestion_2024_TMO_1_1_de3c1f2d27.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    {' '}
                                    Informe de Gestión 2024 TMO
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                Rendición de Cuentas – Vigencia 2025
                                <div className="list-group">

                                  <a
                                    href="https://apiwebtm.com/uploads/Estrategia_de_Rendicion_de_Cuentas_Vigencia_2025_01afaad590.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Estrategia de Rendición de Cuentas – Vigencia 2025
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/ACTA_No_1_1_e3dfe2404a.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Acta No. 01 – Activación del Comité y solicitud de insumos.
                                  </a>
                                    <a
                                    href="https://apiwebtm.com/uploads/ACTA_No_2_1_580e8225a4.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Acta No. 02 – Consolidación y priorización de contenidos.
                                  </a>
                                    <a
                                    href="https://apiwebtm.com/uploads/ACTA_No_3_1_c1ef5f54db.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Acta No. 03 – Validación de cifras y aprobación de contenidos.
                                  </a>
                                    <a
                                    href="https://apiwebtm.com/uploads/ACTA_No_4_1_9058f720b0.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Acta No. 04 – Participación en la audiencia pública sectorial.
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/ACTA_No_5_1_311d1ae07f.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Acta No. 05 – Evaluación del proceso y aprobación del informe.
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Presentacion_de_la_audiencia_publica_sectorial_Eje_Ciudad_Dinamica_ab70ea60f7.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                  Presentación de la audiencia pública sectorial – Eje Ciudad Dinámica
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_DE_RENDICION_2025_1_1148fa9c8d.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Informe de Rendición de Cuentas – Vigencia 2025.
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/RESOLUCION_206_DE_2025_COMITE_DE_RENDICION_DE_CUENTAS_13ea333251.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Resolución 206 de 2025 - Comité de Rendición de Cuentas
                                  </a>
                                  

                                </div>
                              </li>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourSevenFour"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourSevenFour"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourSevenFour"
                          >
                            4.7.4 informes a organismos de inspeccion,
                            vigilancia y control supersociedades,
                            supertransporte
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourSevenFour"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourSevenFour"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/CUMPLIMIENTO_DNDA_VIG_2018_d7cba0336f.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2018
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/CUMPLIMIENTO_DNDA_VIG_2019_c56055d3e6.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Certificado_DNDA_VIG_2020_d1ac06377d.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Certificado_DNDA_VIG_2021_021707f355.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>

                              <a
                                href="https://apiwebtm.com/uploads/CERTIFICADO_DNDA_VIG_2022_b7d1675297.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/INFORME_DERECHOS_AUTOR_2023_TM_3f148e4e2b.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2023
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourSevenFive"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourSevenFive"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourSevenFive"
                          >
                            4.7.5 Planes de mejoramiento internos o externos o
                            de rendicion de cuentas
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourSevenFive"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourSevenFive"
                        >
                          <div className="accordion-body">
                            <li className="list-group-item list-group-item-action ">
                              Contraloría Distrital de Barranquilla
                              <div className="list-group">
                                <a
                                  href="https://apiwebtm.com/uploads/PLAN_DE_MEJORA_CDB_vig_2018_c1392f476d.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2018
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/PLAN_DE_MEJORA_CDB_vig_2019_26ca60beb6.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2019
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/PLAN_DE_MEJORA_CDB_vig_2020_279383ab40.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2020
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/PLAN_DE_MEJORA_CDB_vig_2021_a0ff3e1d41.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2021
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/1er_SEGUIMIENTO_Plan_Mejoramiento_2022_5840a5fdf9.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2022
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/SEGUIMIENTO_PLAN_DE_MEJORAMIENTO_VIGENCIA_2024_A_CORTE_31_MAR_2025_1_0fb7d52b0d.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2025
                                </a>
                              </div>
                            </li>
                            <li className="list-group-item list-group-item-action ">
                              Oficina de CIG-TMO
                              <div className="list-group">
                                <a
                                  href="aaa"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2026
                                </a>
                              </div>
                            </li>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4.8 Informes pormenorizados */}
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingFourEight"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseFourEight"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseFourEight"
                    >
                      4.8 Informes de la Oficina de Control Interno.
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseFourEight"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingFourEight"
                  >
                    <div className="accordion-body">
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourCero"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourEightCero"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourEightCero"
                          >
                            Institucionalidad Oficina De Control Interno
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourEightCero"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourEightCero"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="###"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Estatuto de auditoria
                              </a>
                              <a
                                href="###"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Codigo de ética de Auditor
                              </a>
                              <a
                                href="###"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Resolucion Comité Coordinador de CIG-TMO
                              </a>

                              <li className="list-group-item list-group-item-action ">
                                Planes de Auditorias
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Plan_Anual_de_Auditorias_CIG_TMO_2026_1a42d6f03e.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Plan de Auditorías CIG-TMO 2026
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                Planes de Acción
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/PLAN_DE_ACCION_DIRECCION_CIG_TMO_2026_91d09b9b78.pdf "
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Plan de Acción Dirección CIG-TMO 2026
                                  </a>
                                </div>
                              </li>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourEight"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourEightOne"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourEightOne"
                          >
                            4.8.1 Auditorías Internas de Gestión
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourEightOne"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourEightOne"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <li className="list-group-item list-group-item-action ">
                                2017
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/INF_FINAL_CONTABILIDAD_VIG_2017_fff81409f5.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    AUDITORIA AL PROCESO CONTABLE
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_FINAL_PRESUPUESTO_VIG_2017_b45dd90d4c.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    AUDITORIA AL PROCESO PRESUPUESTO
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/INF_NOMINA_Y_PREST_SOCIALES_VIG_2017_8636586916.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    AUDITORIA DE NOMINA
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/INF_FINAL_TESORERIA_VIGENCIA_2017_7b4577865b.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    AUDITORIA TESORERIA
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2018
                                <li className="list-group-item list-group-item-action ">
                                  AUDITORIA FIDUBOGOTA
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_ENE_MZO_2018_9dfc12f6af.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      INFORME FIDUBOGOTA ENERO-MZO 2018
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_ABRIL_JUN_2018_6783847143.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      INFORME FIDUBOGOTA ABRIL-JUN 2018
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_JUL_SEP_2018_ebe237cb70.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      INFORME FIDUBOGOTA JUL-SEP 2018
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_OCT_DIC_2017_feca29a7c0.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      INFORME FIDUBOGOTA OCT-DIC 2017
                                    </a>
                                  </div>
                                </li>
                                <a
                                  href="https://apiwebtm.com/uploads/INF_FINAL_CONTABILIDAD_VIG_2018_ef024e67d5.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA AL PROCESO CONTABLE
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INFORME_FINAL_PRESUPUESTO_VIG_2018_633a538169.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA AL PROCESO PRESUPUESTO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INF_FINAL_TESORERIA_VIGENCIA_2018_ba3909cf3b.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA TESORERIA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INF_FINAL_NOMINA_Y_PREST_SOCIALES_VIG_2018_a6bdd604a6.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA NOMINA
                                </a>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2019
                                <li className="list-group-item list-group-item-action ">
                                  AUDITORIA FIDUBOGOTA
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_ENE_MZO_2019_a6b466eefb.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      INFORME FIDUBOGOTA ENERO-MZO 2019
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_ABRIL_JUN_2019_5b792dfbc9.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      INFORME FIDUBOGOTA ABRIL-JUN 2019
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_JUL_SEP_2019_6f42f5131c.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      INFORME FIDUBOGOTA JUL-SEP 2019
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_OCT_DIC_2018_82ea7d3ca6.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      INFORME FIDUBOGOTA OCT-DIC 2018
                                    </a>
                                  </div>
                                </li>
                                <a
                                  href="https://apiwebtm.com/uploads/INF_FINAL_CONTABILIDAD_VIG_2019_71b67d950b.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA AL PROCESO CONTABLE
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INFORME_FINAL_PRESUPUESTO_VIG_2019_5a939115ff.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA AL PROCESO PRESUPUESTO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INF_FINAL_TESORERIA_VIGENCIA_2019_fdeec04516.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA TESORERIA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INF_FINAL_NOMINA_Y_PREST_SOCIALES_VIG_2019_5f43ad396c.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA NOMINA
                                </a>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2020
                                <li className="list-group-item list-group-item-action ">
                                  AUDITORIA FIDUBOGOTA
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_ENE_MZO_2020_5936b74bda.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      INFORME FIDUBOGOTA ENERO-MZO 2020
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_ABRIL_JUN_2020_adae3411f4.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      INFORME FIDUBOGOTA ABRIL-JUN 2020
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_JULIO_SEPT_2020_3a96ee474d.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      INFORME FIDUBOGOTA JUL-SEP 2020
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_OCT_DIC_2019_d388e43bd9.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      INFORME FIDUBOGOTA OCT-DIC 2019
                                    </a>
                                  </div>
                                </li>
                                <a
                                  href="https://apiwebtm.com/uploads/INF_FINAL_CONTABILIDAD_VIG_2020_052125448a.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA AL PROCESO CONTABLE
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INFORME_FINAL_PRESUPUESTO_VIG_2020_bf0c9973aa.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA AL PROCESO PRESUPUESTO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INF_FINAL_TESORERIA_VIGENCIA_2020_8e0e809f10.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA TESORERIA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INF_FINAL_NOMINA_Y_PREST_SOCIALES_VIG_2020_91237a1aa2.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA NOMINA
                                </a>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2021
                                <li className="list-group-item list-group-item-action ">
                                  AUDITORIA FIDUBOGOTA
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_ENE_MZO_2021_410354966f.pdf"
                                      className="list-group-item list-group-item-action"
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      INFORME FIDUBOGOTA ENE-MZO 2021
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_ABRIL_JUN_2021_5da2cd704f.pdf"
                                      className="list-group-item list-group-item-action"
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      INFORME FIDUBOGOTA ABRIL-JUN 2021
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_JUL_SEPT_2021_674d3de49b.pdf"
                                      className="list-group-item list-group-item-action"
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      INFORME FIDUBOGOTA JUL-SEPT 2021
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_OCT_DIC_2020_42eb8b3f03.pdf"
                                      className="list-group-item list-group-item-action"
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      INFORME FIDUBOGOTA OCT-DIC 2020
                                    </a>
                                  </div>
                                </li>
                                <a
                                  href="https://apiwebtm.com/uploads/INF_FINAL_AUDIT_CONTABILIDAD_VIG_2021_2_3094f252ef.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA AL PROCESO CONTABLE
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INFORME_FINAL_PRESUPUESTO_VIG_2021_1ff53cec0c.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA AL PROCESO PRESUPUESTO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INFORME_FINAL_AUDIT_TESORERIA_VIG_2021_0536257757.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA TESORERIA
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INFORME_FINAL_AUDIT_NOM_Y_P_SOC_2021_a96210ead7.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA NOMINA
                                </a>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2022
                               
                                <a
                                  href="https://apiwebtm.com/uploads/INF_FINAL_CONTABILIDAD_VIG_2022_dc437593bd.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA AL PROCESO CONTABLE
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Informe_preli_Auditoria_Presupuesto_vig_2022_36e0bba79f.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA AL PROCESO PRESUPUESTO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INFORME_FINAL_AUDIT_NOM_Y_P_SOC_2022_1b90973800.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA NOMINA
                                </a>
                                
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2023
                               
                                <a
                                  href="https://apiwebtm.com/uploads/Informe_final_Contabilidad_Vig_2023_7c79059453.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA AL PROCESO CONTABLE
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INFORME_AUDITORIA_PRESUPUESTO_2023_b9a3b2afb8.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA AL PROCESO PRESUPUESTO
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/INFORME_AUDITORIA_TESORERIA_VIGENCIA_2023_16bd055911.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA TESORERIA 
                                </a>
                                 <a
                                  href="https://apiwebtm.com/uploads/Informe_definitivo_Gestion_Humana_Nomina_y_Prest_Sociales_2023_d8d966a8b4.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA NOMINA
                                </a>

                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2024
                               
                                <a
                                  href="https://apiwebtm.com/uploads/Informe_Final_Auditoria_Presupuesto_vig_2024_d71e032c13.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA AL PROCESO PRESUPUESTO
                                </a>
                              
                                <a
                                  href="https://apiwebtm.com/uploads/Informe_final_Tesoreria_Vig_2023_385d0942d3.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA TESORERIA 
                                </a>
                               

                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2025
                               
                                <a
                                  href="https://apiwebtm.com/uploads/AUDITORIA_CONTABILIDAD_VIG_2024_06ff515a37.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA AL PROCESO PRESUPUESTO
                                </a>
                              
                                <a
                                  href="https://apiwebtm.com/uploads/AUDITORIA_TESORERIA_VIG_2024_c32da628f1.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  AUDITORIA TESORERIA 
                                </a>
                                

                              </li>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourEight"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourEightOne"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourEightOne"
                          >
                            4.8.1 Auditoria Derechos de Autor
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourEightOne"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourEightOne"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/CUMPLIMIENTO_DNDA_VIG_2018_526bb9b744.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2018
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/CUMPLIMIENTO_DNDA_VIG_2019_60532cff54.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Certificado_DNDA_VIG_2020_9a870fad8e.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Certificado_DNDA_VIG_2021_731c483d99.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/CERTIFICADO_DNDA_VIG_2022_b7d1675297.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/INFORME_DERECHOS_AUTOR_2023_TM_3f148e4e2b.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2023
                              </a>

                              <li className="list-group-item list-group-item-action ">
                                2024
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_SOFTWARE_LEGAL_vig_2024_87e5774526.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe Software Legal vig 2024
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Certificado_cumplimiento_Software_legal_vig_2024_9e30ff5ebf.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Certificado de cumplimiento softwere
                                    vig.2024
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2025
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/INF_DERECHOS_DE_AUTOR_VIG_2025_a_PUBLICAR_4f200f8132.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe software legal vigencia 2025
                                  </a>
                                </div>
                              </li>
                            </div>
                          </div>
                        </div>
                      </div> */}
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingThreeSevenTwo"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseThreeSevenTwo"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseThreeSevenTwo"
                          >
                            4.8.2 Auditorias De Entes De Control
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseThreeSevenTwo"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingThreeSevenTwo"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              
                              <li className="list-group-item list-group-item-action ">
                                2018
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/4_8_INFORME_AUDITORIA_CDB_VIG_2018_f9bcf6bad9.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe Auditoría CDB Vig 2018
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/PLAN_DE_MEJORA_CDB_vig_2018_1330f13b39.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Plan de Mejora CDB vig 2018
                                  </a>
                                </div>
                              </li>
                              
                              <li className="list-group-item list-group-item-action ">
                                2019
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/4_8_INFORME_AUDITORIA_CDB_VIG_2019_7dcba6b1eb.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe auditoría CDB vig 2019
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/PLAN_DE_MEJORA_CDB_vig_2019_3fd30a1537.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Plan de mejora CDB vig 2019
                                  </a>
                                </div>
                              </li>
                              
                              <li className="list-group-item list-group-item-action ">
                                2020
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/4_8_INFORME_AUDITORIA_CDB_VIG_2020_4f19d5ede0.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe auditoría CDB vig 2020
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/PLAN_DE_MEJORA_CDB_vig_2020_4e74acb7b8.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Plan de mejora CDB vig 2020
                                  </a>
                                </div>
                              </li>
                              
                              <li className="list-group-item list-group-item-action ">
                                2021
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/4_8_INFORME_AUDITORIA_VIG_2021_b76e99e23a.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe auditoría CDB vig 2021
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/PLAN_DE_MEJORA_CDB_vig_2021_dfddce5cc8.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Plan de mejora CDB vig 2021
                                  </a>
                                </div>
                              </li>
                             
                              <li className="list-group-item list-group-item-action ">
                                2022
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/TRANSMETRO_INFORME_FINAL_CONTRALORIA_2022_d2e03e5e79.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe final Contraloría 2022.
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/1er_SEGUIMIENTO_Plan_Mejoramiento_2022_5840a5fdf9.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Plan de mejora CDB vig 2022
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/ULTIMO_SEGUIMIENTO_PLAN_DE_MEJORA_VIG_2022_663d2fd6df.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Último seguimiento-Plan de mejora CDB vig.
                                    2022
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2023
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Informe_Final_TRANSMETRO_vigencia_2023_1_11e311165c.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe Final Transmetro
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/1er_Seguimiento_PLAN_DE_MEJORAMIENTO_CDB_VIG_2023_36f97e36ac.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    1er Seguimiento plan de mejoramiento CDB
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2024
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_FINAL_TRANSMETRO_vig_2024_1_309f5fa1f9.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe Final Transmetro
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/PLAN_MEJORAMIENTO_CONTRALORIA_AUDITORIA_VIGENCIA_2024_F_87db996ee3.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Plan Mejoramiento Contraloria  Auditoria Vigencia 2024
                                  </a>
                                    <a
                                    href="https://apiwebtm.com/uploads/PRIMER_SEGUIMIENTO_PLAN_DE_MEJORAMIENTO_VIGENCIA_2024_1_a29f5cc03b.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Primer Seguimiento Plan De Mejoramiento  Vigencia 2024
                                  </a>
                                   <a
                                    href="https://apiwebtm.com/uploads/SEGUNDO_SEGUIMIENTO_PLAN_DE_MEJORA_VIGENCIA_2024_1_1_17710ead3e.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    segundo seguimiento plan de mejora vigencia 2024 1
                                  </a>
                                </div>
                              </li>
                            </div>
                          </div>
                        </div>
                      </div>
                     

                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourSevenThree"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourSevenThree"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourSevenThree"
                          >
                            4.8.3 Informes Pormenorizado Del Estado Del Sistema
                            De Control Interno
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourSevenThree"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourSevenThree"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/Informe_Pormenorizado_Noviembre_Diciembre_2019_95f9fe4522.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/INFORMES_PORMENORIZADOS_2020_7166a59965.rar"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/INFORMES_PORMENORIZADOS_2021_94fb76e67d.rar"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/INFORMES_PORMENORIZADOS_2022_a86149cf51.7z"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                             
                              <li className="list-group-item list-group-item-action ">
                                2023
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Informe_pormenorizado_Ene_Jun_2023_fe5d53ca65.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe pormenorizado Ene-Jun
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Informe_pormenorizado_Jul_Dic_2023_f5d68cb5f2.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe pormenorizado Jul-Dic
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2024
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_PORMENORIZADO_ENE_JUN_2024_f4c889ec78.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe pormenorizado Ene-jun 2024
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/CONCLUSIONES_INFORME_PARAMETRIZADO_DEL_SCI_JUL_DIC_2024_8e006be531.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Conclusiones Informe Parametrizado Del SCI
                                    Jul-Dic 2024
                                  </a>
                                </div>
                              </li>

                              <li className="list-group-item list-group-item-action ">
                                2025
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/CONCLUSIONES_INFORME_PARAMETRIZADO_DEL_SCI_JUL_DIC_2024_fb759b8450.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Conclusiones informe parametrizado
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/CONCLUSIONES_INFORME_PORMENORIZADO_En_Jun_2025_4f6f71b98f.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Conclusiones informe pormenorizado en-jun
                                    2025
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_PORMENORIZADO_JUL_DIC_2025_6cba0ede52.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe Pormenorizado del Estado del Sistema
                                    de Control Interno Jul - Dic 2025
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2026
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_PORMENORIZADO_DEL_SCI_ENE_JUNIO_2026_7906006d8f.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe Pormenorizado Del Sistema De Control Interno Ene- Jun 2026
                                  </a>
                                
                                </div>
                              </li>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourEightFour"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourEightFour"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourEightFour"
                          >
                            4.8.4 Otros Informes Y/O Consultas
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourEightFour"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourEightFour"
                        >
                          <div className="accordion-body">
                          
                                    <div className="accordion-item">
                              <h2
                                className="accordion-header"
                                id="panelsStayOpen-headingFourEightFourOne"
                              >
                                <button
                                  className="accordion-button collapsed"
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target="#panelsStayOpen-collapseFourEightFourOne"
                                  aria-expanded="false"
                                  aria-controls="panelsStayOpen-collapseFourEightFourOne"
                                >
                                  4.8.4.1 Informes Control Interno Contable
                                </button>
                              </h2>
                              <div
                                id="panelsStayOpen-collapseFourEightFourOne"
                                className="accordion-collapse collapse"
                                aria-labelledby="panelsStayOpen-headingFourEightFourOne"
                              >
                                <div className="accordion-body">
                                  <div className="list-group">
                                    <li className="list-group-item list-group-item-action ">
                                      2023
                                      <div className="list-group">
                                        <a
                                          href="https://apiwebtm.com/uploads/INFORME_CONTROL_INTERNO_CONTABLE_2023_82935e9538.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe Control Interno Contable
                                        </a>

                                      </div>
                                    </li>
                                     <li className="list-group-item list-group-item-action ">
                                      2024
                                      <div className="list-group">
                                        <a
                                          href="https://apiwebtm.com/uploads/INFORME_CONTROL_INTERNO_CONTABLE_2024_1d81014e3e.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                        Informe Control Interno Contable
                                        </a>
                                         </div>
                                    </li>
                                    <li className="list-group-item list-group-item-action ">
                                      2025
                                      <div className="list-group">
                                        <a
                                          href="https://apiwebtm.com/uploads/INFORME_CONTROL_INTERNO_CONTABLE_2025_8e2580f919.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe Control Interno Contable
                                        </a>

                                      </div>
                                    </li>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="accordion-item">
                              <h2
                                className="accordion-header"
                                id="panelsStayOpen-headingFourEightFourTwo"
                              >
                                <button
                                  className="accordion-button collapsed"
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target="#panelsStayOpen-collapseFourEightFourTwo"
                                  aria-expanded="false"
                                  aria-controls="panelsStayOpen-collapseFourEightFourTwo"
                                >
                                  4.8.4.2 Informes Furag
                                </button>
                              </h2>
                              <div
                                id="panelsStayOpen-collapseFourEightFourTwo"
                                className="accordion-collapse collapse"
                                aria-labelledby="panelsStayOpen-headingFourEightFourTwo"
                              >
                                <div className="accordion-body">
                                  <div className="list-group">
                                      <li className="list-group-item list-group-item-action ">
                                      2023
                                      <div className="list-group">
                                        <a
                                          href="https://apiwebtm.com/uploads/RESULTADOS_FURAG_VIG_2023_dc704ae6b0.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Resultados Furag 2023
                                        </a>

                                      </div>
                                    </li>
                                   <li className="list-group-item list-group-item-action ">
                                      2024
                                      <div className="list-group">
                                        <a
                                          href="https://apiwebtm.com/uploads/RESULTADOS_FURAG_VIG_2024_78509b24cb.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Resultados Furag 2024
                                        </a>

                                      </div>
                                    </li>
                                    <li className="list-group-item list-group-item-action ">
                                      2025
                                      <div className="list-group">
                                        <a
                                          href="vacio"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Resultados Furag 2025
                                        </a>

                                      </div>
                                    </li>
                                    
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="accordion-item">
                              <h2
                                className="accordion-header"
                                id="panelsStayOpen-headingFourEightFourThree"
                              >
                                <button
                                  className="accordion-button collapsed"
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target="#panelsStayOpen-collapseFourEightFourThree"
                                  aria-expanded="false"
                                  aria-controls="panelsStayOpen-collapseFourEightFourThree"
                                >
                                  4.8.4.3  Informes de Austeridad del Gasto
                                </button>
                              </h2>
                              <div
                                id="panelsStayOpen-collapseFourEightFourThree"
                                className="accordion-collapse collapse"
                                aria-labelledby="panelsStayOpen-headingFourEightFourThree"
                              >
                                <div className="accordion-body">
                                  <div className="list-group">
                                      <li className="list-group-item list-group-item-action ">
                                     2025
                                      <div className="list-group">
                                        <a
                                          href="https://apiwebtm.com/uploads/Inf_Austeridad_del_GASTO_TRANSMETRO_ENE_DIC_2024_VS_2025_6a261529c5.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                        Informe Austeridad del GASTO TRANSMETRO ENE-DIC 2024 VS 2025
                                        </a>

                                      </div>
                                    </li>
                                   <li className="list-group-item list-group-item-action ">
                                      2026
                                      <div className="list-group">
                                        <a
                                          href="https://apiwebtm.com/uploads/Inf_Austeridad_del_GASTO_TRANSMETRO_ENE_MAR_2025_VS_2026_2934cfaa94.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                           Informe Austeridad del GASTO TRANSMETRO ENE-MAR 2025 VS 2026
                                        </a>
                                        <a
                                          href="https://apiwebtm.com/uploads/Inf_Austeridad_del_GASTO_TRANSMETRO_ENE_JUN_2025_VS_2026_2ef54fd708.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                            Informe De Austeridad Del Gasto 2do Trimestre
                                        </a>
                                        <a
                                          href="https://apiwebtm.com/uploads/Inf_Austeridad_del_GASTO_TRANSMETRO_ENE_SEP_2025_VS_2026_c81467f8f7.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                            Informe de Austeridad del Gasto Transmetro Enero - Septiembre 2025 vs 2026. 
                                        </a>

                                      </div>
                                    </li>

                                  </div>
                                </div>
                              </div>
                            </div>
                             <div className="accordion-item">
                              <h2
                                className="accordion-header"
                                id="panelsStayOpen-headingFourEightFourFour"
                              >
                                <button
                                  className="accordion-button collapsed"
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target="#panelsStayOpen-collapseFourEightFourFour"
                                  aria-expanded="false"
                                  aria-controls="panelsStayOpen-collapseFourEightFourFour"
                                >
                                  4.8.4.4 Informes Derechos De Autor-Software Legal 
                                </button>
                              </h2>
                              <div
                                id="panelsStayOpen-collapseFourEightFourFour"
                                className="accordion-collapse collapse"
                                aria-labelledby="panelsStayOpen-headingFourEightFourFour"
                              >
                                <div className="accordion-body">
                                  <div className="list-group">
   
                              <a
                                href="https://apiwebtm.com/uploads/CUMPLIMIENTO_DNDA_VIG_2018_526bb9b744.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2018
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/CUMPLIMIENTO_DNDA_VIG_2019_60532cff54.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Certificado_DNDA_VIG_2020_9a870fad8e.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Certificado_DNDA_VIG_2021_731c483d99.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/CERTIFICADO_DNDA_VIG_2022_b7d1675297.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/INFORME_DERECHOS_AUTOR_2023_TM_3f148e4e2b.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2023
                              </a>

                              <li className="list-group-item list-group-item-action ">
                                2024
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_SOFTWARE_LEGAL_vig_2024_87e5774526.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe Software Legal vig 2024
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Certificado_cumplimiento_Software_legal_vig_2024_9e30ff5ebf.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Certificado de cumplimiento softwere
                                    vig.2024
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2025
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/INF_DERECHOS_DE_AUTOR_VIG_2025_a_PUBLICAR_4f200f8132.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe software legal vigencia 2025
                                  </a>
                                </div>
                              </li>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourEightFourFive"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourEightFourFive"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourEightFourFive"
                          >
                            4.8.4.5 Informes del comportamiento en la atención de
                            las PQRDSF
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourEightFourFive"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourEightFourFive"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <li className="list-group-item list-group-item-action ">
                                2025
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Informe_PQRDSF_JUL_A_DIC_2025_1cf84e0d94.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe del comportamiento en La atención de
                                    las PQRDSF Jul - Dic 2025
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2026
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Informe_PQRDSSF_ENE_A_JUN_2026_55f77264fd.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                     Informe del comportamiento en La atención de las PQRDSSF Enero - Junio 2026
                                  </a>
                                </div>
                              </li>
                            </div>
                          </div>
                        </div>
                        </div>
                        <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourEightFourSix"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourEightFourSix"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourEightFourSix"
                          >
                            4.8.4.6  Informe De Seguimiento  ITA
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourEightFourSix"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourEightFourSix"
                        >
                          <div className="accordion-body">
                            <div className="list-group">

                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_SEGUIMIENTO_ITA_A_MAYO_2026_2d40f909cf.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Informe De Seguimiento  ITA
                                  </a>

                            </div>
                          </div>
                        </div>
                        </div>
                            {/* <div className="accordion-item">
                              <h2
                                className="accordion-header"
                                id="panelsStayOpen-headingFourEightFourOne"
                              >
                                <button
                                  className="accordion-button collapsed"
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target="#panelsStayOpen-collapseFourEightFourOne"
                                  aria-expanded="false"
                                  aria-controls="panelsStayOpen-collapseFourEightFourOne"
                                >
                                  4.8.4.1 AUDITORIA AUSTERIDAD
                                </button>
                              </h2>
                              <div
                                id="panelsStayOpen-collapseFourEightFourOne"
                                className="accordion-collapse collapse"
                                aria-labelledby="panelsStayOpen-headingFourEightFourOne"
                              >
                                <div className="accordion-body">
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/AUSTERIDAD_2018_ba346d23d9.rar"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2018
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/AUSTERIDAD_2019_728721a464.rar"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2019
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/AUSTERIDAD_2020_a6db9bce02.rar"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2020
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/AUSTERIDAD_2021_dd1751edbb.rar"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2021
                                    </a>
                                    
                                    <li className="list-group-item list-group-item-action ">
                                      2022
                                      <div className="list-group">
                                        <a
                                          href="https://apiwebtm.com/uploads/INFORME_AUSTERIDAD_1er_TRIM_2021_2022_7b696f5c88.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe Austeridad 1er. TRIM 2021-2022
                                        </a>
                                        <a
                                          href="https://apiwebtm.com/uploads/INFORME_AUSTERIDAD_2_DO_TRIM_ABRIL_JUN_2021_2022_d59aadba55.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe Austeridad 2do. Trim Abril -
                                          Jun 2021-2022
                                        </a>
                                        <a
                                          href="https://apiwebtm.com/uploads/INFORME_AUSTERIDAD_CUARTO_TRIMESTRE_2020_2021_5854d0dff3.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe Austeridad Cuarto Trimestre
                                          2020-2021
                                        </a>{' '}
                                        <a
                                          href="https://apiwebtm.com/uploads/INFORME_AUSTERIDAD_TERCER_TRIMESTRE_2021_2022_5ff9d590bb.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe Auditoria Tercer Trimestre
                                          2021-2022
                                        </a>
                                        <a
                                          href="https://apiwebtm.com/uploads/INFORME_AUSTERIDAD_CUARTO_TRIMESTRE_2021_2022_3e6d234d18.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe Austeridad cuarto trimestre
                                          2021-2022
                                        </a>
                                      </div>
                                    </li>

                                    <li className="list-group-item list-group-item-action ">
                                      2023
                                      <div className="list-group">
                                        <a
                                          href="https://apiwebtm.com/uploads/INFORME_AUSTERIDAD_PRIMER_TRIM_2022_2023_6288992185.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe Austeridad primer trim
                                          2022-2023
                                        </a>
                                        <a
                                          href="https://apiwebtm.com/uploads/INFORME_AUSTERIDAD_2_DO_TRIM_ABRIL_JUN_2022_2023_95bba043cf.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe Austeridad 2do. trim abril-jun
                                          2022-2023
                                        </a>
                                        <a
                                          href="https://apiwebtm.com/uploads/INFORME_AUSTERIDAD_TERCER_TRIMESTRE_2022_2023_a90e490629.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe Austeridad tercer trimestre
                                          2022-2023
                                        </a>
                                        <a
                                          href="https://apiwebtm.com/uploads/Informe_Austeridad_DEFINITIVO_7a7b12aa8e.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe Austeridad Cuarto Trimestre
                                          2022-2023
                                        </a>
                                      </div>
                                    </li>

                                    <li className="list-group-item list-group-item-action ">
                                      2024
                                      <div className="list-group">
                                        <a
                                          href="https://apiwebtm.com/uploads/INFORME_AUSTERIDAD_PRIMER_TRIM_2023_2024_933d781ef3.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe de Austeridad - Primer
                                          Trimestre 2023-2024
                                        </a>

                                        <a
                                          href="https://apiwebtm.com/uploads/INFORME_AUSTERIDAD_ULTIMO_TRIM_2022_2023_e562593315.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe de Austeridad - Último
                                          Trimestre 2022-2023
                                        </a>
                                        <a
                                          href="https://apiwebtm.com/uploads/Informe_Austeridad_2do_Trim_2023_2024_a7b95594d6.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe Austeridad 2do.Trim.2023-2024
                                        </a>
                                        <a
                                          href="https://apiwebtm.com/uploads/Informe_Austeridad_3er_Trim_2023_2024_f22fe9a83b.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe Austeridad 3er.Trim.2023-2024
                                        </a>
                                      </div>
                                    </li>

                                    <li className="list-group-item list-group-item-action ">
                                      2025
                                      <div className="list-group">
                                        <a
                                          href="https://apiwebtm.com/uploads/Informe_Final_Austeridad_1_Trim_2024_2025_d36c43bf15.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe Final Austeridad 1° Trim
                                        </a>

                                        <a
                                          href="https://apiwebtm.com/uploads/Informe_Final_Austeridad_2_Trim_2024_2025_4645b6ec0a.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe Final Austeridad 2° Trim
                                        </a>
                                        <a
                                          href="https://apiwebtm.com/uploads/Informe_Austeridad_4to_Trim_2023_2024_860597dceb.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe Austeridad 4to Trim
                                        </a>
                                        <a
                                          href="https://apiwebtm.com/uploads/Inf_Austeridad_del_GASTO_TRANSMETRO_ENE_DIC_2024_VS_2025_c97dec9938.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Inf Austeridad del GASTO TRANSMETRO
                                          ENE-DIC 2024 VS 2025
                                        </a>
                                      </div>
                                    </li>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="accordion-item">
                              <h2
                                className="accordion-header"
                                id="panelsStayOpen-headingFourEightFourTwo"
                              >
                                <button
                                  className="accordion-button collapsed"
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target="#panelsStayOpen-collapseFourEightFourTwo"
                                  aria-expanded="false"
                                  aria-controls="panelsStayOpen-collapseFourEightFourTwo"
                                >
                                  4.8.4.2 AUDITORIAS FIDUBOGOTA
                                </button>
                              </h2>
                              <div
                                id="panelsStayOpen-collapseFourEightFourTwo"
                                className="accordion-collapse collapse"
                                aria-labelledby="panelsStayOpen-headingFourEightFourTwo"
                              >
                                <div className="accordion-body">
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_2018_f80c653f83.rar"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2018
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_2019_1fb880b97a.rar"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2019
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_2020_5954a01d54.rar"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2020
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FIDUBOGOTA_2021_fb7cc3a477.rar"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2021
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="accordion-item">
                              <h2
                                className="accordion-header"
                                id="panelsStayOpen-headingFourEightFourThree"
                              >
                                <button
                                  className="accordion-button collapsed"
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target="#panelsStayOpen-collapseFourEightFourThree"
                                  aria-expanded="false"
                                  aria-controls="panelsStayOpen-collapseFourEightFourThree"
                                >
                                  4.8.4.3 AUDITORIAS NOMINA
                                </button>
                              </h2>
                              <div
                                id="panelsStayOpen-collapseFourEightFourThree"
                                className="accordion-collapse collapse"
                                aria-labelledby="panelsStayOpen-headingFourEightFourThree"
                              >
                                <div className="accordion-body">
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/INF_NOMINA_Y_PREST_SOCIALES_VIG_2017_8636586916.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2017
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INF_FINAL_NOMINA_Y_PREST_SOCIALES_VIG_2018_a6bdd604a6.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2018
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INF_FINAL_NOMINA_Y_PREST_SOCIALES_VIG_2019_5f43ad396c.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2019
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INF_FINAL_NOMINA_Y_PREST_SOCIALES_VIG_2020_91237a1aa2.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2020
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FINAL_AUDIT_NOM_Y_P_SOC_2021_a96210ead7.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2021
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FINAL_AUDIT_NOM_Y_P_SOC_2022_1b90973800.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2022
                                    </a>
                                    <li className="list-group-item list-group-item-action ">
                                      2023
                                      <div className="list-group">
                                        <a
                                          href="https://apiwebtm.com/uploads/Informe_definitivo_Gestion_Humana_Nomina_y_Prest_Sociales_2023_d8d966a8b4.pdf"
                                          className="list-group-item list-group-item-action "
                                          target="_blank"
                                          rel="noreferrer"
                                        >
                                          Informe definitivo, Gestión Humana,
                                          Nómina y Pres. Sociales.
                                        </a>
                                      </div>
                                    </li>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="accordion-item">
                              <h2
                                className="accordion-header"
                                id="panelsStayOpen-headingFourEightFourFour"
                              >
                                <button
                                  className="accordion-button collapsed"
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target="#panelsStayOpen-collapseFourEightFourFour"
                                  aria-expanded="false"
                                  aria-controls="panelsStayOpen-collapseFourEightFourFour"
                                >
                                  4.8.4.4 AUDITORIAS PRESUPUESTO
                                </button>
                              </h2>
                              <div
                                id="panelsStayOpen-collapseFourEightFourFour"
                                className="accordion-collapse collapse"
                                aria-labelledby="panelsStayOpen-headingFourEightFourFour"
                              >
                                <div className="accordion-body">
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FINAL_PRESUPUESTO_VIG_2017_b45dd90d4c.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2017
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FINAL_PRESUPUESTO_VIG_2018_633a538169.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2018
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FINAL_PRESUPUESTO_VIG_2019_5a939115ff.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2019
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FINAL_PRESUPUESTO_VIG_2020_bf0c9973aa.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2020
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FINAL_PRESUPUESTO_VIG_2021_1ff53cec0c.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2021
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/Informe_preli_Auditoria_Presupuesto_vig_2022_36e0bba79f.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2022
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_AUDITORIA_PRESUPUESTO_2023_b9a3b2afb8.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2023
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/Informe_Final_Auditoria_Presupuesto_vig_2024_d71e032c13.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2024
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="accordion-item">
                              <h2
                                className="accordion-header"
                                id="panelsStayOpen-headingFourEightFourFive"
                              >
                                <button
                                  className="accordion-button collapsed"
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target="#panelsStayOpen-collapseFourEightFourFive"
                                  aria-expanded="false"
                                  aria-controls="panelsStayOpen-collapseFourEightFourFive"
                                >
                                  4.8.4.5 AUDITORIAS PROCESOS CONTABLES
                                </button>
                              </h2>
                              <div
                                id="panelsStayOpen-collapseFourEightFourFive"
                                className="accordion-collapse collapse"
                                aria-labelledby="panelsStayOpen-headingFourEightFourFive"
                              >
                                <div className="accordion-body">
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/INF_FINAL_CONTABILIDAD_VIG_2017_fff81409f5.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2017
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INF_FINAL_CONTABILIDAD_VIG_2018_ef024e67d5.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2018
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INF_FINAL_CONTABILIDAD_VIG_2019_71b67d950b.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2019
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INF_FINAL_CONTABILIDAD_VIG_2020_052125448a.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2020
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INF_FINAL_AUDIT_CONTABILIDAD_VIG_2021_2_3094f252ef.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2021
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INF_FINAL_CONTABILIDAD_VIG_2022_dc437593bd.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2022
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/Informe_final_Contabilidad_Vig_2023_7c79059453.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2023
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="accordion-item">
                              <h2
                                className="accordion-header"
                                id="panelsStayOpen-headingFourEightFourSix"
                              >
                                <button
                                  className="accordion-button collapsed"
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target="#panelsStayOpen-collapseFourEightFourSix"
                                  aria-expanded="false"
                                  aria-controls="panelsStayOpen-collapseFourEightFourSix"
                                >
                                  4.8.4.6 AUDITORIAS TESORERIA
                                </button>
                              </h2>
                              <div
                                id="panelsStayOpen-collapseFourEightFourSix"
                                className="accordion-collapse collapse"
                                aria-labelledby="panelsStayOpen-headingFourEightFourSix"
                              >
                                <div className="accordion-body">
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/INF_FINAL_TESORERIA_VIGENCIA_2017_7b4577865b.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2017
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INF_FINAL_TESORERIA_VIGENCIA_2018_ba3909cf3b.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2018
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INF_FINAL_TESORERIA_VIGENCIA_2019_fdeec04516.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2019
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INF_FINAL_TESORERIA_VIGENCIA_2020_8e0e809f10.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2020
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_FINAL_AUDIT_TESORERIA_VIG_2021_0536257757.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2021
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/INFORME_AUDITORIA_TESORERIA_VIGENCIA_2023_16bd055911.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2023
                                    </a>
                                    <a
                                      href="https://apiwebtm.com/uploads/Informe_final_Tesoreria_Vig_2023_385d0942d3.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      2024
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div> */}
                          </div>
                        </div>
                      </div>

                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourSevenFive"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourSevenFive"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourSevenFive"
                          >
                            4.8.5 Informes de Gestión Oficina de Control Interno
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourSevenFive"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourSevenFive"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/INFORME_DE_GESTION_OCI_VIG_2018_3db400b623.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2018
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/INFORME_DE_GESTION_OFICINA_DE_CONTROL_INTERNO_VIG_2019_8d557eb1e6.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/INFORME_DE_GESTION_OCI_vig_2020_52ac1481e9.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/INFORME_DE_GESTION_OCI_VIG_2021_059baee754.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Informe_de_Gestion_Oficina_Control_Interno_vig_2022_ffe99ae73d.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Informe_de_Gestion_Oficina_Control_Interno_vig_2023_d6cff5762c.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2023
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Informe_de_Gestion_OCI_vig_2024_bbcfa4030d.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2024
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourEightSix"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourEightSix"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourEightSix"
                          >
                            4.8.6 Informes Pormenorizados
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourEightSix"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourEightSix"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/Informe_Pormenorizado_Noviembre_Diciembre_2019_95f9fe4522.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/INFORMES_PORMENORIZADOS_2020_7166a59965.rar"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/INFORMES_PORMENORIZADOS_2021_94fb76e67d.rar"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/INFORMES_PORMENORIZADOS_2022_a86149cf51.7z"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                              
                              <li className="list-group-item list-group-item-action ">
                                2023
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Informe_pormenorizado_Ene_Jun_2023_fe5d53ca65.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe pormenorizado Ene-Jun
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Informe_pormenorizado_Jul_Dic_2023_f5d68cb5f2.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe pormenorizado Jul-Dic
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2024
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_PORMENORIZADO_ENE_JUN_2024_f4c889ec78.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe pormenorizado Ene-jun 2024
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/CONCLUSIONES_INFORME_PARAMETRIZADO_DEL_SCI_JUL_DIC_2024_8e006be531.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Conclusiones Informe Parametrizado Del SCI
                                    Jul-Dic 2024
                                  </a>
                                </div>
                              </li>

                              <li className="list-group-item list-group-item-action ">
                                2025
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/CONCLUSIONES_INFORME_PARAMETRIZADO_DEL_SCI_JUL_DIC_2024_fb759b8450.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Conclusiones informe parametrizado
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/CONCLUSIONES_INFORME_PORMENORIZADO_En_Jun_2025_4f6f71b98f.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Conclusiones informe pormenorizado en-jun
                                    2025
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_PORMENORIZADO_JUL_DIC_2025_6cba0ede52.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe Pormenorizado del Estado del Sistema
                                    de Control Interno Jul - Dic 2025
                                  </a>
                                </div>
                              </li>
                            </div>
                          </div>
                        </div>
                      </div> */}
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourEightSix"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourEightSix"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourEightSix"
                          >
                            4.8.6 Reportes Ley de cuotas
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourEightSix"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourEightSix"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              {/* <a
                                href="https://apiwebtm.com/uploads/IN_FORME_LEY_DE_CUOTA_TRANSMETRO_VIGERNCIA_2024_148d47ad7b.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Informe sobre la Ley de Cuota - Transmisión
                                Vigencia 2024
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Reporte_de_Cumplimiento_Ley_de_Cuotas_2024_b278d56b09.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Reporte de Cumplimiento - Ley de Cuotas 2024
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/INFORME_LEY_DE_CUOTAS_CORTE_31_AGOSTO_2024_1732354cc1.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Informe ley de cuotas corte 31 agosto 2024
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/FORMULARIO_REPORTE_LEY_DE_CUOTAS_PARTICIPACION_EFECTIVA_DE_LA_MUJER_EN_LOS_CARGOS_DE_NIVEL_DIRECTIVO_EN_EL_ESTADO_COLOMBIANO_VIGENCIA_2024_corregido_4f129fd123.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Formulario ley de cuotas participación mujer
                                directivos 2024
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Reporte_Ley_de_Cuotas_corte_agosto_2024_ultimo_1_042f1df39f.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Reporte Ley de Cuotas - corte agosto 2024 ultimo
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/INFORME_LEY_DE_CUOTAS_CORTE_SEP_15_2025_a18aa531f9.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Informe ley de cuotas corte sep. 15 2025
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/INFORME_LEY_DE_CUOTAS_CORTE_SEP_15_2025_ad8bb158aa.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Segundo Reporte Ley de Cuota Mujer
                              </a> */}
                                <li className="list-group-item list-group-item-action ">
                                2024
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Reporte_de_Cumplimiento_Ley_de_Cuotas_2024_b278d56b09.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                  Reporte Ley De Cuotas A Corte Febrero 2024
                                  </a>
                                  
                                </div>
                                 <a
                                    href="https://apiwebtm.com/uploads/Reporte_Ley_de_Cuotas_corte_agosto_2024_ultimo_1_042f1df39f.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                  Reporte Ley De Cuotas A Corte Agosto 2024
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/IN_FORME_LEY_DE_CUOTA_TRANSMETRO_VIGERNCIA_2024_148d47ad7b.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                  Informe Verificacion Reporte De Ley De Cuotas A Febrero 2024
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_LEY_DE_CUOTAS_CORTE_31_AGOSTO_2024_1732354cc1.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                  Informe Verificacion Reporte De Ley De Cuotas A Agosto 2024
                                  </a>
                              </li>
                              
                               <li className="list-group-item list-group-item-action ">
                                2025
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_LEY_DE_CUOTAS_CORTE_SEP_15_2025_a18aa531f9.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                  Informe De Verificacion Reporte De Ley De Cuotas A Sept 2025
                                  </a>
                                  
                                </div>
                              </li>
                               <li className="list-group-item list-group-item-action ">
                                2026
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_DE_VERIFICACION_A_REPORTE_DE_LEY_DE_CUOTAS_VIG_2026_838d38fa51.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                  Informe De Verificacion Reporte Ley De Cuota Vig  2026 
                                  </a>
                                  
                                </div>
                              </li>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourEightSeven"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourEightSeven"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourEightSeven"
                          >
                            4.8.7 Informes de seguimiento a las matrices de
                            riesgos institucional
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourEightSeven"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourEightSeven"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/INFORME_MAPA_DE_RIESGO_INSTITUCIONAL_TRANSMETRO_2024_MATRICES_499338dd16.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                Primer informe de seguimiento al mapa de riesgos
                                institucional
                              </a>
                              <li className="list-group-item list-group-item-action ">
                                2026
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_SEGUIMIENTO_A_RIESGOS_A_JUN_2026_d8798408ed.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe De Seguimiento A Riesgos Con Corte A Jun 2026
                                  </a>
                                  
                                </div>
                              </li>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourEightEight"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourEightEight"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourEightEight"
                          >
                            4.8.8 Informes por Dependencia
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourEightEight"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourEightEight"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <li className="list-group-item list-group-item-action ">
                                2024
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/EVALUACION_POR_DEPENDENCIA_ENERO_JUNIO_2024_TRANSMETRO_OCI_811ce9314f.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Evaluación por dependencia (OCI)
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/EVALUACION_FINAL_POR_DEPENDENCIA_VIGENCIA_2024_compressed_6270701d33.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Evaluación final por dependencia (OCI)
                                  </a>
                                </div>
                              </li>
                              <li className="list-group-item list-group-item-action ">
                                2025
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/EVALUACION_POR_DEPENDENCIA_1er_SEM_VIGENCIA_2025_1_7936d9f4e3.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Evaluación por dependencias 1er semestre
                                    2025
                                  </a>
                                </div>
                              </li>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourEightNine"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourEightNine"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourEightNine"
                          >
                            4.8.9 Informes del comportamiento en la atención de
                            las PQRDSF
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourEightNine"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourEightNine"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <li className="list-group-item list-group-item-action ">
                                2025
                                <div className="list-group">
                                  <a
                                    href="https://apiwebtm.com/uploads/Informe_PQRDSF_JUL_A_DIC_2025_1cf84e0d94.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Informe del comportamiento en La atención de
                                    las PQRDSF Jul - Dic 2025
                                  </a>
                                </div>
                              </li>
                            </div>
                          </div>
                        </div>
                      </div> */}

                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingFourNine"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseFourNine"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseFourNine"
                    >
                      4.9 Gestión Documental
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseFourNine"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingFourNine"
                  >
                    <div className="accordion-body">
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourNineOne"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourNineOne"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourNineOne"
                          >
                            4.9.1 Lineamientos y Políticas de Gestión Documental
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourNineOne"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourNineOne"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              
                              
                              {/* <a
                                href="https://apiwebtm.com/"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2017
                              </a> */}

                              
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourNineTwo"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourNineTwo"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourNineTwo"
                          >
                            4.9.2 Instrumentos de Gestión Documental
                          </button>
                        </h2>
                        <div  id="panelsStayOpen-collapseFourNineTwo"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourNineTwo"
                        >
                          <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourNineTwoOne"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourNineTwoOne"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourNineTwoOne"
                          >
                            4.9.2.1  Programa de gestión documental - PGD
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourNineTwoOne"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourNineTwoOne"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/Programa_de_Gestion_Documental_0787f86fdf.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2019 - 2023
                              </a>
                            
                              <a
                                href="https://apiwebtm.com/uploads/PROGRAMA_DE_GESTION_DOCUMENTAL_PGD_b1e3a6ccaa.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2024 - 2027
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Tablas de retención doumental */}
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourNineTwoTwo"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourNineTwoTwo"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourNineTwoTwo"
                          >
                            4.9.2.2  Tablas de retención documental - TRD
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourNineTwoTwo"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourNineTwoTwo"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/Tablas_de_Retencion_Documental_Transmetro_SAS_2021_8f64676cc8.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/TABLAS_DE_RETENCION_TRANSMETRO_SAS_2022_b1f3ef5950.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Cuadro de clasificación documental */}
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourNineTwoThree"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourNineTwoThree"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourNineTwoThree"
                          >
                            4.9.2.3  Cuadro de clasificación documental - CCD
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourNineTwoThree"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourNineTwoThree"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/CUADRO_DE_CLASIFICACION_DOCUMENTAL_TRANSMETRO_S_A_S_1_2b319c4ec3.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Plan institucional de archivos - PINAR */}
                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourNineTwoFour"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourNineTwoFour"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourNineTwoFour"
                          >
                            4.9.2.4  Plan institucional de archivos - PINAR
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourNineTwoFour"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourNineTwoFour"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/Plan_Institucional_de_Archivos_PINAR_2020_5d8a9606a3.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2020
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Plan_Institucional_de_Archivos_PINAR_2021_34cbe32ec3.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/Pinar_2022_1_compressed_2ffe5c77fa.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2022
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PINAR_2024_2028_bb99ed9290.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2024
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PINAR_TRANSMETRO_2025_ACTUALIZACION_1eed493f6b.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2025
                              </a>
                              <a
                                href="https://apiwebtm.com/uploads/PINAR_TRANSMETRO_2026_f9bb290578.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2026
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/*  */}

                      <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourNineTwoFive"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourNineTwoFive"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourNineTwoFive"
                          >
                            4.9.2.5  Sistema integrado de conservacion - SIC
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourNineTwoFive"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourNineTwoFive"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                              <a
                                href="https://apiwebtm.com/uploads/SISTEMA_INTEGRADO_DE_CONSERVACION_TRANSMETRO_1_40c02fcdca.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2021
                              </a>
                            </div>
                          </div>
                        </div>
                      </div> 
                       <div className="accordion-item">
                        <h2
                          className="accordion-header"
                          id="panelsStayOpen-headingFourNineTwoSix"
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#panelsStayOpen-collapseFourNineTwoSix"
                            aria-expanded="false"
                            aria-controls="panelsStayOpen-collapseFourNineTwoSix"
                          >
                            4.9.2.6 Modelo de requisitos para la gestion de documentos
                          </button>
                        </h2>
                        <div
                          id="panelsStayOpen-collapseFourNineTwoSix"
                          className="accordion-collapse collapse"
                          aria-labelledby="panelsStayOpen-headingFourNineTwoSix"
                        >
                          <div className="accordion-body">
                            <div className="list-group">
                               <a
                                href="https://apiwebtm.com/uploads/MOREQ_2025_b94c5f457b.pdf"
                                className="list-group-item list-group-item-action "
                                target="_blank"
                                rel="noreferrer"
                              >
                                2025
                              </a>
                            </div>
                          </div>
                        </div>
                      </div> 
                        </div>
                      </div>
                     
                    </div>
                  </div>
                </div>
                {/* 4.10 Informes  sobre acceso a información, quejas y reclamos */}
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingFourTen"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseFourTen"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseFourTen"
                    >
                      4.10 Informes sobre acceso a información, quejas y
                      reclamos
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseFourTen"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingFourTen"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <a
                          href="https://apiwebtm.com/uploads/2015_Informes_PQRS_e863121f7b.zip"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          2015
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/2016_Informes_PQRS_f71c1afdcf.zip"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          2016
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/2017_Informes_PQRS_6a127e6313.zip"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          2017
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/2018_Informes_PQRS_fbc199818d.zip"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          2018
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/2019_Informes_PQRS_32906b55dd.zip"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          2019
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/2020_Informes_PQRS_aab05e1872.zip"
                          className="list-group-item list-group-item-action"
                          target="_blank"
                          rel="noreferrer"
                        >
                          2020
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/2021_Informes_PQRS_e5a190ca0e.zip"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          2021
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/2022_Informes_PQRS_bab9c03fc9.zip"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          2022
                        </a>
                        {/* <a
                          href="https://apiwebtm.com/uploads/Informe_pqrsdf_trimestre_2023_64ef5b74b8.rar"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          2023
                        </a> */}
                        <li className="list-group-item list-group-item-action ">
                          2023
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Informe_pqrsdf_I_trimestre_2023_4df85d5bf3.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Informe pqrsdf I trimestre 2023
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Informe_pqrsdf_II_trimestre_2023_1da0476021.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Informe pqrsdf II trimestre 2023
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Informe_pqrsdf_III_trimestre_2023_62e422435f.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Informe pqrsdf III trimestre 2023
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/informe_pqrsdf_IV_trimestre_2023_f6a381280b.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              informe pqrsdf IV trimestre 2023
                            </a>
                          </div>
                        </li>

                        <li className="list-group-item list-group-item-action ">
                          2024
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/INFORME_PQRSDF_TRIMESTRE_01_DE_ENERO_31_DE_MARZO_2024_1_58a1777699.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Informe pqrsdf Primer Trimestre 2024
                            </a>

                            <a
                              href="https://apiwebtm.com/uploads/INFORME_PQRSDF_TRIMESTRE_ABRIL_JUNIO_2024_1_697c68ae1d.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Informe pqrsdf trimestre Abril - Junio 2024
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/INFORME_DE_GESTION_PQRSDF_Tercer_trimestre_1_de_julio_a_30_de_septiembre_del_2024_DEFINITIVO_f60ca6c382.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Informe de gestión pqrsdf
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Informe_de_gestion_PQRSDF_1_OCTUBRE_A_31_DE_DE_DICIEMBRE_DEL_2024_DEFINITIVO_b23291dd04.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Informe de gestión pqrsdf - 1 octubre a 31 de
                              diciembre
                            </a>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2025
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Informe_de_gestion_PQRSDF_1_DE_ENERO_A_31_DE_MARZO_DE_2025_pdf_cd1bf7f825.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Informe PQRSDF primer trimestre 2025
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/INFORME_DE_GESTION_PQRSDF_1_DE_ABRIL_A_30_DE_JUNIO_DE_2025_72cb244f1d.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Informe PQRSDF segundo trimestre 2025
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Informe_de_gestion_PQRSDF_1_DE_JULIO_A_30_DE_SEPTIEMBRE_DE_2025_8229f586dc.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Informe PQRSDF tercer trimestre 2025
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Informe_de_gestion_PQRSDF_1_DE_OCTUBRE_A_31_DE_DICIEMBRE_DE_2025_1_95ddc4718d.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Informe PQRSDF cuarto trimestre 2025
                            </a>
                          </div>
                        </li>
                         <li className="list-group-item list-group-item-action ">
                          2026
                          <div className="list-group">
                          <a
                              href="https://apiwebtm.com/uploads/Informe_de_gestion_PQRSDF_1_DE_ENERO_31_MARZO_DEL_2026_dbb21ff038.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                             Informe PQRSDF - Primer Trimestre 2026
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Informe_de_gestion_PQRSDF_01_DE_ABRIL_A_30_DE_JUNIO_DEL_2026_b179ed4dfe.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                            Informe PQRSDF - Segundo Trimestre 2026
                            </a> 
                            <a
                              href="https://apiwebtm.com/uploads/3er_Informe_de_gestion_PQRSDF_JULIO_SEPTIEMBRE_2026_1_7218eb5485.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                            Informe PQRSDF - Tercer Trimestre 2026
                            </a>
                          </div>
                        </li>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* 5. Tramites */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="panelsStayOpen-headingFive">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#panelsStayOpen-collapseFive"
              aria-expanded="false"
              aria-controls="panelsStayOpen-collapseFive"
            >
              5. Trámites
            </button>
          </h2>
          <div
            id="panelsStayOpen-collapseFive"
            className="accordion-collapse collapse"
            aria-labelledby="panelsStayOpen-headingFive"
          >
            <div className="accordion-body">
              <p>Transmetro, por su naturaleza no realiza Trámites.</p>
            </div>
          </div>
        </div>
        {/* 6. Participa */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="panelsStayOpen-headingSix">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#panelsStayOpen-collapseSix"
              aria-expanded="false"
              aria-controls="panelsStayOpen-collapseSix"
            >
              6. Participa
            </button>
          </h2>
          <div
            id="panelsStayOpen-collapseSix"
            className="accordion-collapse collapse"
            aria-labelledby="panelsStayOpen-headingSix"
          >
            <div className="accordion-item">
              <div className="accordion-body">
                <div className="list-group">
                  {/* <!-- Button trigger modal --> */}

                  <button
                    type="button"
                    className="btn text-start"
                    data-bs-toggle="modal"
                    data-bs-target="#participaModal"
                  >
                    6.1 Encuesta de participación ciudadana
                  </button>

                  {/* <!-- Modal --> */}
                  <div
                    className="modal fade"
                    id="participaModal"
                    aria-labelledby="participaModalLabel"
                    aria-hidden="true"
                  >
                    <div className="modal-dialog modal-dialog-centered">
                      <div className="modal-content">
                        <div className="modal-header">
                          <h5 className="modal-title" id="participaModalLabel">
                            Encuestas Transmetro
                          </h5>
                          <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                          />
                        </div>
                        <div
                          className="modal-body "
                          style={{ width: '150wh', height: '3518px' }}
                        >
                          <iframe
                            title="Encuesta Participa "
                            src="https://docs.google.com/forms/d/e/1FAIpQLSf09BqWz8VMWtDk9bbDc-XMe3IUFznefwpXUmmq4pDRgJv5xg/viewform?embedded=true"
                            style={{
                              width: '100%',
                              height: '3518px',
                            }}
                            frameBorder="0"
                            marginHeight="0"
                            marginWidth="0"
                          />
                        </div>
                        <div className="modal-footer">
                          <button
                            type="button"
                            className="btn btn-secondary"
                            data-bs-dismiss="modal"
                            style={{ color: 'white' }}
                          >
                            Cerrar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2
                className="accordion-header"
                id="panelsStayOpen-headingSixTwo"
              >
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#panelsStayOpen-collapseSixTwo"
                  aria-expanded="false"
                  aria-controls="panelsStayOpen-collapseSixTwo"
                >
                  6.2 Rendición de cuentas
                </button>
              </h2>
              <div
                id="panelsStayOpen-collapseSixTwo"
                className="accordion-collapse collapse"
                aria-labelledby="panelsStayOpen-headingSixTwo"
              >
                <div className="accordion-body">
                  <div className="list-group">
                    <a
                      href="https://apiwebtm.com/uploads/Redincion_de_cuenta_2022_463a33ad75.rar"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      2021
                    </a>
                    <div className="accordion-item">
                      <h2
                        className="accordion-header"
                        id="panelsStayOpen-headingSixTwoOne"
                      >
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#panelsStayOpen-collapseSixTwoOne"
                          aria-expanded="false"
                          aria-controls="panelsStayOpen-collapseSixTwoOne"
                        >
                          2022
                        </button>
                      </h2>
                      <div
                        id="panelsStayOpen-collapseSixTwoOne"
                        className="accordion-collapse collapse"
                        aria-labelledby="panelsStayOpen-headingSixTwoOne"
                      >
                        <div className="accordion-body">
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/decreto_0014_de_2023_rendicion_de_cuenta_db64ee93d0.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Decreto
                            </a>
                            <div className="accordion-item">
                              <h2
                                className="accordion-header"
                                id="panelsStayOpen-headingSixTwoTwo"
                              >
                                <button
                                  className="accordion-button collapsed"
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target="#panelsStayOpen-collapseSixTwoTwo"
                                  aria-expanded="false"
                                  aria-controls="panelsStayOpen-collapseSixTwoTwo"
                                >
                                  Informes de Gestión
                                </button>
                              </h2>
                              <div
                                id="panelsStayOpen-collapseSixTwoTwo"
                                className="accordion-collapse collapse"
                                aria-labelledby="panelsStayOpen-headingSixTwoTwo"
                              >
                                <div className="accordion-body">
                                  <div className="list-group">
                                    <a
                                      href="https://apiwebtm.com/uploads/Informe_de_Gestion_2022_d0f3fdda11.pdf"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Informe de Gestión 2022.
                                    </a>
                                    <a
                                      href="https://app.powerbi.com/view?r=eyJrIjoiNzA4OTAwMTAtNjU1Yi00YzcwLWIyMmQtZmFhNzQxNWFiM2FhIiwidCI6IjQwMDNhNWU2LTljYmEtNDQzNS1hOGIyLWM3YjVjYjkwYTUzNiIsImMiOjR9"
                                      className="list-group-item list-group-item-action "
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      Informe consolidado Rendición de Cuentas
                                      Alcaldía de Barranquilla 2022.
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="accordion-item">
                              <h2
                                className="accordion-header"
                                id="panelsStayOpen-headingSixTwoTwo"
                              >
                                <button
                                  className="accordion-button collapsed"
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target="#panelsStayOpen-collapseSixTwoThree"
                                  aria-expanded="false"
                                  aria-controls="panelsStayOpen-collapseSixTwoThree"
                                >
                                  Formularios de Participación
                                </button>
                              </h2>
                              <div
                                id="panelsStayOpen-collapseSixTwoThree"
                                className="accordion-collapse collapse"
                                aria-labelledby="panelsStayOpen-headingSixTwoThree"
                              >
                                <div className="accordion-body">
                                  <div className="list-group">
                                    <li className="list-group-item list-group-item-action ">
                                      <strong>
                                        {' '}
                                        Rendición de Cuentas Alcaldía de
                                        Barranquilla 2022.
                                      </strong>
                                      <div className="list-group">
                                        Haz preguntas relacionadas con el
                                        cumplimiento de las metas del plan de
                                        desarrollo de la Alcaldía de
                                        Barranquilla durante la vigencia 2022.
                                        <a href="https://survey123.arcgis.com/share/e773483303bb406da1abbfbd852b687d">
                                          <button
                                            type="button"
                                            className="btn text-primary "
                                          >
                                            Formulario aquí
                                          </button>
                                        </a>
                                      </div>
                                    </li>

                                    <li className="list-group-item list-group-item-action ">
                                      <strong>
                                        {' '}
                                        Rendición de Cuentas Transmetro 2022.
                                      </strong>
                                      <div className="list-group">
                                        Haz preguntas relacionadas con el
                                        cumplimiento de las metas del plan de
                                        desarrollo de Transmetro durante la
                                        vigencia 2022.
                                      </div>
                                      <div className="list-group">
                                        <a href="https://forms.gle/aCLUNzQ371orjjXM6">
                                          <button
                                            type="button"
                                            className="btn text-primary "
                                          >
                                            Formulario aquí
                                          </button>
                                        </a>{' '}
                                      </div>
                                    </li>
                                    {/* <li className="list-group-item list-group-item-action ">
                                      Informe consolidado Rendición de Cuentas
                                      Alcaldía de Barranquilla 2022.
                                      <div className="list-group">
                                        <a href="https://app.powerbi.com/view?r=eyJrIjoiNzA4OTAwMTAtNjU1Yi00YzcwLWIyMmQtZmFhNzQxNWFiM2FhIiwidCI6IjQwMDNhNWU2LTljYmEtNDQzNS1hOGIyLWM3YjVjYjkwYTUzNiIsImMiOjR9">
                                          <button
                                            type="button"
                                            className="btn text-primary "
                                          >
                                            Informe aquí
                                          </button>
                                        </a>{' '}
                                      </div>
                                    </li> */}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h2
                        className="accordion-header"
                        id="panelsStayOpen-headingSixTwoOneOne"
                      >
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#panelsStayOpen-collapseSixTwoOneOne"
                          aria-expanded="false"
                          aria-controls="panelsStayOpen-collapseSixTwoOneOne"
                        >
                          2020 - 2023
                        </button>
                      </h2>
                      <div
                        id="panelsStayOpen-collapseSixTwoOneOne"
                        className="accordion-collapse collapse"
                        aria-labelledby="panelsStayOpen-headingSixTwoOneOne"
                      >
                        <div className="accordion-body">
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Alcaldia_balance_de_resultados_2020_2023_06d5966c7c.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Alcaldía balance de resultados 2020-2023
                            </a>
                            <a
                              href="https://www.barranquilla.gov.co/transparencia/planeacion/informes-de-gestion-evaluacion-y-auditoria/informe-de-rendicion-de-cuentas-a-los-ciudadanos/rendicion-de-cuentas-2020-2023"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Rendición de Cuentas 2020 – 2023
                              (barranquilla.gov.co).
                            </a>
                            <a
                              href="https://survey123.arcgis.com/share/cd7691b04eaa4ad288d9b7bed907cf67"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Formulario de Participación Rendición de Cuentas
                              2020-2023 (arcgis.com).
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Rendicion_de_Cuentas_Informe_preliminar_de_Transmetro_78ccbc4124.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Rendición de Cuentas - Informe preliminar de
                              Transmetro
                            </a>

                            {/* <a
                              href="https://apiwebtm.com/uploads/Informe_de_Gestion_2022_d0f3fdda11.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                               Informes de Gestión
                            </a> */}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h2
                        className="accordion-header"
                        id="panelsStayOpen-headingSixTwoOneOne"
                      >
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#panelsStayOpen-collapseSixTwoOneTwo"
                          aria-expanded="false"
                          aria-controls="panelsStayOpen-collapseSixTwoOneTwo"
                        >
                          2024
                        </button>
                      </h2>
                      <div
                        id="panelsStayOpen-collapseSixTwoOneTwo"
                        className="accordion-collapse collapse"
                        aria-labelledby="panelsStayOpen-headingSixTwoOneTwo"
                      >
                        <div className="accordion-body">
                          <div className="list-group">
                            <a
                              href="https://barranquilla.gov.co/transparencia/participa/rendicion-de-cuentas"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Espacio para que la ciudadanía postule temáticas
                            </a>

                            <a
                              href="https://barranquilla.gov.co/wp-content/uploads/2025/08/estrategia-comunicacion-rendicion-cuentas.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Estrategia de comunicación para la rendición de
                              cuentas
                            </a>
                            <a
                              href="https://barranquilla.gov.co/transparencia/planeacion/informes-de-gestion-evaluacion-y-auditoria/informe-de-rendicion-de-cuentas-a-los-ciudadanos"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Informe de gestión 2024 a los ciudadanos –
                              Alcaldía de Barranquilla, Distrito Especial,
                              Industrial y Portuario
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Informe_de_Gestion_Transmetro_2024_1_4d409ec85c.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              {' '}
                              Informe de Gestion Transmetro 2024
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Informe_de_Gestion_2024_TMO_1_1_de3c1f2d27.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              {' '}
                              Informe de Gestión 2024 TMO
                            </a>
                            <a
                              href="https://barranquilla.gov.co/6-6-7-memorias-de-cada-evento"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              {' '}
                              6.6.7 Memorias de cada evento – Alcaldía de
                              Barranquilla, Distrito Especial, Industrial y
                              Portuario
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/acta_de_rendicion_ciudad_dinamica_1_8d51c05637.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Acta de rendicion ciudad dinamica
                            </a>

                            {/* <a
                              href="https://apiwebtm.com/uploads/Informe_de_Gestion_2022_d0f3fdda11.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                               Informes de Gestión
                            </a> */}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h2
                        className="accordion-header"
                        id="panelsStayOpen-headingSixTwoOneTree"
                      >
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#panelsStayOpen-collapseSixTwoOneTree"
                          aria-expanded="false"
                          aria-controls="panelsStayOpen-collapseSixTwoOneTree"
                        >
                          2025
                        </button>
                      </h2>
                      <div
                        id="panelsStayOpen-collapseSixTwoOneTree"
                        className="accordion-collapse collapse"
                        aria-labelledby="panelsStayOpen-headingSixTwoOneTree"
                      >
                        <div className="accordion-body">
                          <div className="list-group">
                            {/* <a
                              href="https://apiwebtm.com/uploads/ESTRATEGIA_DE_RENDICION_DE_CUENTAS_2025_342e7def43.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              
                              Estrategia De Rendición De Cuentas 2025
                            </a> */}
                             {/* <a
                              href="https://apiwebtm.com/uploads/COMITE_DE_RENDICION_DE_CUENTAS_c33a55daf5.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Comité De Rendición De Cuentas
                            </a> */}
                             <a
                              href="https://apiwebtm.com/uploads/estrategia_comunicacion_rendicion_cuentas_a2f9421831.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Estrategia De Comunicación De Rendición De Cuentas
                            </a>
                            {/* <a
                              href="https://apiwebtm.com/uploads/Informe_de_Gestion_Transmetro_2025_1_1_c94a9d5c42.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Informe de Gestión Tranmsetro 2025
                            </a> */}
                            <a
                                    href="https://apiwebtm.com/uploads/Estrategia_de_Rendicion_de_Cuentas_Vigencia_2025_01afaad590.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Estrategia de Rendición de Cuentas – Vigencia 2025
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/ACTA_No_1_1_e3dfe2404a.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Acta No. 01 – Activación del Comité y solicitud de insumos.
                                  </a>
                                    <a
                                    href="https://apiwebtm.com/uploads/ACTA_No_2_1_580e8225a4.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Acta No. 02 – Consolidación y priorización de contenidos.
                                  </a>
                                    <a
                                    href="https://apiwebtm.com/uploads/ACTA_No_3_1_c1ef5f54db.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Acta No. 03 – Validación de cifras y aprobación de contenidos.
                                  </a>
                                    <a
                                    href="https://apiwebtm.com/uploads/ACTA_No_4_1_9058f720b0.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Acta No. 04 – Participación en la audiencia pública sectorial.
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/ACTA_No_5_1_311d1ae07f.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Acta No. 05 – Evaluación del proceso y aprobación del informe.
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/Presentacion_de_la_audiencia_publica_sectorial_Eje_Ciudad_Dinamica_ab70ea60f7.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                  Presentación de la audiencia pública sectorial – Eje Ciudad Dinámica
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/INFORME_DE_RENDICION_2025_1_1148fa9c8d.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Informe de Rendición de Cuentas – Vigencia 2025.
                                  </a>
                                  <a
                                    href="https://apiwebtm.com/uploads/RESOLUCION_206_DE_2025_COMITE_DE_RENDICION_DE_CUENTAS_13ea333251.pdf"
                                    className="list-group-item list-group-item-action "
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                   Resolución 206 de 2025 - Comité de Rendición de Cuentas
                                  </a>

                            
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* <div className="accordion-item">
                      <h2
                        className="accordion-header"
                        id="panelsStayOpen-headingSixTwoOneTwo"
                      >
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#panelsStayOpen-collapseSixTwoOneTwo"
                          aria-expanded="false"
                          aria-controls="panelsStayOpen-collapseSixTwoOneTwo"
                        >
                          2024
                        </button>
                      </h2>
                      <div
                        id="panelsStayOpen-collapseSixTwoOneTwo"
                        className="accordion-collapse collapse"
                        aria-labelledby="panelsStayOpen-headingSixTwoOneTwo"
                      >
                        <div className="accordion-body">
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/2da_Medicion_de_satisfaccion_Transmetro_agosto_2024_085a53cf05.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              2da Medición de satisfacción - agosto 2024
                            </a>
                          </div>
                        </div>
                      </div>
                    </div> */}
                  </div>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2
                className="accordion-header"
                id="panelsStayOpen-headingSixThree"
              >
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#panelsStayOpen-collapseSixThree"
                  aria-expanded="false"
                  aria-controls="panelsStayOpen-collapseSixThree"
                >
                  6.3 Medición de Satisfacción
                </button>
              </h2>
              <div
                id="panelsStayOpen-collapseSixThree"
                className="accordion-collapse collapse"
                aria-labelledby="panelsStayOpen-headingSixThree"
              >
                <div className="accordion-body">
                  {/* <div className="list-group">
                    <a
                      href="https://apiwebtm.com/uploads/Medicion_de_Satisfaccion_3056ae121c.rar"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      Medición de Satisfacción
                    </a>
                  </div> */}
                  <li className="list-group-item list-group-item-action ">
                    2022
                    <div className="list-group">
                      <a
                        href="https://apiwebtm.com/uploads/Medicion_de_satisfaccion_Graficos_Primer_trimestre_2022_97440b7c44.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        Medición de satisfacción - Graficos Primer trimestre
                        2022
                      </a>
                      <a
                        href="https://apiwebtm.com/uploads/Medicion_de_satisfaccion_Graficos_Segundo_trimestre_2022_fd5850aee1.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        Medición de satisfacción - Gráficos Segundo trimestre
                        2022
                      </a>
                      <a
                        href="https://apiwebtm.com/uploads/Medicion_de_satisfaccion_Graficos_tercer_trimestre_2022_0c82789201.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        Medición de satisfacción - Gráficos tercer trimestre
                        2022
                      </a>
                      <a
                        href="https://apiwebtm.com/uploads/Medicion_de_satisfaccion_Graficos_Cuarto_trimestre_2022_4d42e1fa1c.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        Medición de satisfacción - Gráficos Cuarto trimestre
                        2022
                      </a>{' '}
                    </div>
                  </li>
                  <li className="list-group-item list-group-item-action ">
                    2023
                    <div className="list-group">
                      <a
                        href="https://apiwebtm.com/uploads/Medicion_de_satisfaccion_1era_2023_3a4b9f2eed.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        Medición de satisfacción - 1era 2023
                      </a>
                      <a
                        href="https://apiwebtm.com/uploads/Medicion_de_satisfaccion_2do_2023_0c769da22e.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        Medición de satisfacción - 2do 2023
                      </a>
                      <a
                        href="https://apiwebtm.com/uploads/Medicion_de_satisfaccion_3era_2023_4d4f666011.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        Medición de satisfacción - 3era 2023
                      </a>{' '}
                    </div>
                  </li>
                  <li className="list-group-item list-group-item-action ">
                    2024
                    <div className="list-group">
                      <a
                        href="https://apiwebtm.com/uploads/1_Medicion_de_satisfaccion_abril_2024_9d23f00589.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        1 Medición de satisfacción - abril 2024
                      </a>
                      <a
                        href="https://apiwebtm.com/uploads/2da_Medicion_de_satisfaccion_Transmetro_agosto_2024_1_ae534156c5.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        2da Medición de satisfacción - Transmetro agosto 2024
                      </a>
                      <a
                        href="https://apiwebtm.com/uploads/3era_Medicion_de_satisfaccion_noviembre_2024_76d1c75600.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        3era Medición de satisfacción - noviembre 2024
                      </a>
                      <a
                        href="https://apiwebtm.com/uploads/4era_Medicion_078922334f.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        4era Medición de satisfacción - diciembre 2024
                      </a>
                    </div>
                  </li>
                  <li className="list-group-item list-group-item-action ">
                    2025
                    <div className="list-group">
                      <a
                        href="https://apiwebtm.com/uploads/Medicion_de_satisfaccion_julio_2025_1e1618a4b2.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        Medición de satisfacción - julio 2025
                      </a>
                      <a
                        href="https://apiwebtm.com/uploads/2da_Medicion_de_satisfaccion_septiembre_2025_4f83c0ddcb.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        2da Medición de satisfacción 2025
                      </a>
                      <a
                        href="https://apiwebtm.com/uploads/3era_Medicion_de_satisfaccion_noviembre_2025_1dee42b4ad.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        3era Medición de satisfacción - noviembre 2025
                      </a>
                      <a
                        href="https://apiwebtm.com/uploads/4ta_Medicion_de_satisfaccion_diciembre_2025_1_cb0e8851a0.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                        4ta Medición de satisfacción - diciembre 2025
                      </a>
                    </div>
                  </li>
                  <li className="list-group-item list-group-item-action ">
                    2026
                    <div className="list-group">
 
                      <a
                        href="https://apiwebtm.com/uploads/1era_Medicion_de_satisfaccion_2026_1_1_ea02a61278.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                       1era Medición de satisfacción - 2026 
                      </a>
                       <a
                        href="https://apiwebtm.com/uploads/2da_medicion_de_satisfaccion_2026_Publico_1_aa42b0fd1e.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                      2da medición de satisfacción - 2026
                      </a>
                      <a
                        href="https://apiwebtm.com/uploads/3ra_Medicion_de_Satisfaccion_2026_Transmetro_pptx_compressed_1_d567b162ef.pdf"
                        className="list-group-item list-group-item-action "
                        target="_blank"
                        rel="noreferrer"
                      >
                      3ra Medición de satisfacción - 2026
                      </a>


                    </div>
                  </li>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* 7. Datos Abiertos */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="panelsStayOpen-headingSeven">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#panelsStayOpen-collapseSeven"
              aria-expanded="false"
              aria-controls="panelsStayOpen-collapseSeven"
            >
              7. Datos abiertos
            </button>
          </h2>
          <div
            id="panelsStayOpen-collapseSeven"
            className="accordion-collapse collapse"
            aria-labelledby="panelsStayOpen-headingSeven"
          >
            <div className="accordion-body">
              <div className="accordion-item">
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingSevenOne"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseSevenOne"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseSevenOne"
                    >
                      7.1 Instrumentos de gestión de la información
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseSevenOne"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingSevenOne"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingSevenOneOne"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseSevenOneOne"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseSevenOneOne"
                            >
                              Programa de gestión documental
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseSevenOneOne"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingSevenOneOne"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <a
                                  href="https://apiwebtm.com/uploads/Programa_de_Gestion_Documental_0787f86fdf.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Programa de gestión documental
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Resolucion_PGD_7e76c42fa8.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Resolución PGD
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Resolucion_Actualizacion_TRD_2022_b9f8222034.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Resolución Actualización TRD 2023
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* Tablas de retención doumental */}
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingSevenOneTwo"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseSevenOneTwo"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseSevenOneTwo"
                            >
                              Tablas de retención documental
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseSevenOneTwo"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingSevenOneTwo"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <a
                                  href="https://apiwebtm.com/uploads/Tablas_de_Retencion_Documental_Transmetro_SAS_2021_8f64676cc8.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2021
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/TABLAS_DE_RETENCION_TRANSMETRO_SAS_2022_b1f3ef5950.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2022
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* Cuadro de clasificación documental */}
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingSevenOneThree"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseSevenOneThree"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseSevenOneThree"
                            >
                              Cuadro de clasificación documental
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseSevenOneThree"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingSevenOneThree"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <a
                                  href="https://apiwebtm.com/uploads/CUADRO_DE_CLASIFICACION_DOCUMENTAL_TRANSMETRO_S_A_S_1_2b319c4ec3.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Cuadro de clasificación documental
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* Plan institucional de archivos - PINAR */}
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingSevenOneFour"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseSevenOneFour"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseSevenOneFour"
                            >
                              Plan institucional de archivos - PINAR
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseSevenOneFour"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingSevenOneFour"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <a
                                  href="https://apiwebtm.com/uploads/Plan_Institucional_de_Archivos_PINAR_2020_5d8a9606a3.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2020
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Plan_Institucional_de_Archivos_PINAR_2021_34cbe32ec3.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2021
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Pinar_2022_1_compressed_2ffe5c77fa.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  2022
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/*  */}

                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingSevenOnefive"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseSevenOnefive"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseSevenOnefive"
                            >
                              Sistema integrado de conservacion
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseSevenOnefive"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingSevenOnefive"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <a
                                  href="https://apiwebtm.com/uploads/SISTEMA_INTEGRADO_DE_CONSERVACION_TRANSMETRO_1_40c02fcdca.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Sistema integrado de conservación
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingSevenTwo"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseSevenTwo"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseSevenTwo"
                    >
                      7.2 Sección de Datos Abiertos
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseSevenTwo"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingSevenTwo"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <a
                          href="https://datos.gov.co/"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Link Datos abiertos (datos.gov.co)
                        </a>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingSevenTwoTwo"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseSevenTwoTwo"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseSevenTwoTwo"
                            >
                              2022
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseSevenTwoTwo"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingSevenTwoTwo"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre01_2022_4e7e5af744.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Demanda diaria Trimestre I
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre02_2022_c33858964a.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Demanda diaria Trimestre II
                                </a>{' '}
                                <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre03_2022_56f143c7c3.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Demanda diaria Trimestre III
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre04_2022_da46ad8672.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Demanda diaria Trimestre IV
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Paraderos_SITM_TM_aea4b7d958.zip"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Archivo geográfico (shapefile) de paraderos
                                  del sistema
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Rutas_SITM_TM_c9c6c247da.zip"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Archivo geográfico (shapefile) del sistema de
                                  rutas de Transmetro
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Puntos_de_recarga_SITM_9c0b73e7cc.rar"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Archivo geográfico (shapefile) de puntos de
                                  recarga activos
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/TABLAS_DE_RETENCION_DOCUMENTAL_5d2e28cc01.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Tablas de retención documental
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/REGISTRO_DE_ACTIVOS_DE_INFORMACION_TRANSMETRO_SAS_9fa7f4b625.pdf"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Registro de Activos de Información
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* <li className="list-group-item list-group-item-action ">
                          2022
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre01_2022_4e7e5af744.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Demanda diaria Trimestre I
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre02_2022_c33858964a.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Demanda diaria Trimestre II
                            </a>{' '}
                            <a
                              href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre03_2022_56f143c7c3.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Demanda diaria Trimestre III
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre04_2022_da46ad8672.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Demanda diaria Trimestre IV
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Paraderos_SITM_TM_aea4b7d958.zip"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Archivo geográfico (shapefile) de paraderos del
                              sistema
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Rutas_SITM_TM_c9c6c247da.zip"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Archivo geográfico (shapefile) del sistema de
                              rutas de Transmetro
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Puntos_de_recarga_SITM_9c0b73e7cc.rar"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Archivo geográfico (shapefile) de puntos de
                              recarga activos
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/TABLAS_DE_RETENCION_DOCUMENTAL_5d2e28cc01.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Tablas de retención documental
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/REGISTRO_DE_ACTIVOS_DE_INFORMACION_TRANSMETRO_SAS_9fa7f4b625.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Registro de Activos de Información
                            </a>
                          </div>
                        </li> */}
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingSevenOneTwo"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseSevenOneTwo"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseSevenOneTwo"
                            >
                              2023
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseSevenOneTwo"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingSevenOneTwo"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre01_2023_b3d87f71f7.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  DemandaDiaria_Trimestre01_2023
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre02_2023_4d9b6b7d75.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  DemandaDiaria_Trimestre02_2023
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre03_2023_109127c263.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  DemandaDiaria_Trimestre03_2023
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre04_2023_23e85cf22f.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  DemandaDiaria_Trimestre04_2023
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Paradas_x_Ruta_SITM_TM_7540413742.zip"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Paradas_x_Ruta__SITM_TM
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/231218_Rutas_SITM_TM_40f9374eaa.zip"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  231218_Rutas_SITM_TM
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingSevenOneFor"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseSevenOneFor"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseSevenOneFor"
                            >
                              2024
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseSevenOneFor"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingSevenOneFor"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <a
                                  href="https://apiwebtm.com/uploads/Paradas_x_Ruta_SITM_TM_7540413742.zip"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Paradas_x_Ruta__SITM_TM
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/231218_Rutas_SITM_TM_40f9374eaa.zip"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  231218_Rutas_SITM_TM
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre01_2024_db4cfeeb79.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Demanda Diaraia_Trimestre01_2024
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre02_2024_94739070a8.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  DemandaDiaria_Trimestre02_2024
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre03_2024_63e83fe412.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  DemandaDiaria_Trimestre03_2024
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre04_2024_f426f2b738.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  DemandaDiaria_Trimestre04_2024
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingSevenOneFive"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseSevenOneFive"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseSevenOneFive"
                            >
                              2025
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseSevenOneFive"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingSevenOneFive"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                
                                <a
                                  href="https://apiwebtm.com/uploads/Paradas_x_Ruta_SITM_TM_78dcac967a.zip"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Paradas_x_Ruta__SITM_TM
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre01_2025_0bb75b6492.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  DemandaDiaria_Trimestre01_2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre02_2025_c6cd62a7f3.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Demanda_Diaria_Trimestre02_2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre03_2025_51fc427b57.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Demanda_Diaria_Trimestre03_2025
                                </a>
                                <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre04_2025_b77a6b0093.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Demanda_Diaria_Trimestre04_202
                                </a>
                               

                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2
                            className="accordion-header"
                            id="panelsStayOpen-headingSevenOneSix"
                          >
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#panelsStayOpen-collapseSevenOneSix"
                              aria-expanded="false"
                              aria-controls="panelsStayOpen-collapseSevenOneSix"
                            >
                              2026
                            </button>
                          </h2>
                          <div
                            id="panelsStayOpen-collapseSevenOneSix"
                            className="accordion-collapse collapse"
                            aria-labelledby="panelsStayOpen-headingSevenOneSix"
                          >
                            <div className="accordion-body">
                              <div className="list-group">
                                <a
                                  href="https://apiwebtm.com/uploads/Paradas_x_Ruta_SITM_TM_f87f60b2e6.zip"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                 Paradas_x_Ruta_SITM_TM
                                </a>
                                 <a
                                  href="https://apiwebtm.com/uploads/Demanda_Diaria_Trimestre01_2026_e4a837ecef.xlsx"
                                  className="list-group-item list-group-item-action "
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  Demanda_Diaria_Trimestre01_2026
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* 8. Informacion Especifica */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="panelsStayOpen-headingEigth">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#panelsStayOpen-collapseEigth"
              aria-expanded="false"
              aria-controls="panelsStayOpen-collapseEigth"
            >
              8. Información específica
            </button>
          </h2>
          <div
            id="panelsStayOpen-collapseEigth"
            className="accordion-collapse collapse"
            aria-labelledby="panelsStayOpen-headingEigth"
          >
            <div className="accordion-body">
              <div className="list-group">
                <a
                  href="/infantil"
                  className="list-group-item list-group-item-action "
                  rel="noreferrer"
                >
                  8.1 Información para población infantil y adolescente
                </a>

                <li className="list-group-item ">
                  8.2 Certificado de accesibilidad de la página web
                  <div className="list-group">
                    <a
                      href="https://apiwebtm.com/uploads/ALCALDIA_DE_779819a9ac.pdf"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      Certificado cumplimiento ITA 2023
                    </a>
                    <a
                      href="https://apiwebtm.com/uploads/Certificado_de_accesibilidad_web_2025_8385cac95b.pdf"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      Certificado de accesibilidad web 2025
                    </a>
                    <a
                      href="https://apiwebtm.com/uploads/Certificado_de_Accesibilidad_web_2026_34d101e1c0.pdf"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      Certificado de Accesibilidad web 2026
                    </a>{' '}
                  </div>
                </li>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingEighthree"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseEighthree"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseEighthree"
                    >
                      8.3 Furag-meci
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseEighthree"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingEighthree"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <a
                          href="https://apiwebtm.com/uploads/CERTIFICADO_DE_CUMPLIMIENTO_DNDA_c7df5f3139.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Certificado de cumplimiento dnda
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/Certificado_Diligenciamiento_FURAG_VIG_2022_JUN_26_2023_2_4c7308ac7c.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Certificado Diligenciamiento FURAG VIG 2022 (JUN 26
                          2023)
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/certificado_furag_mipg_vig_2020_483cce16b2.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Certificado furag mipg vig 2020
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/Certificado_Diligenciamiento_FURAG_VIG_2021_MARZ_2022_RDM_11_2861249524848059163_63ecac678e.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          CertificadoDiligenciamiento FURAG VIG. 2021(MARZ 2022)
                          RDM11_2861249524848059163
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingEightFour"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseEightFour"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseEightFour"
                    >
                      8.4 Furag-mipg
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseEightFour"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingEightFour"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <a
                          href="https://apiwebtm.com/uploads/Certificado_de_Cumplimiento_FURAG_II_065c2bdcc4.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Certificado de Cumplimiento FURAG II
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/Certificado_diligenciamiento_2020_7cdcba792d.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Certificado diligenciamiento 2020
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/Certificado_Diligenciamiento_RDM_11_3429718201682133808_c4d8886805.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          CertificadoDiligenciamientoRDM11_3429718201682133808
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/Certificado_Diligenciamiento_RDM_11_4865492343856390832_2a45e5ec76.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          CertificadoDiligenciamientoRDM11_4865492343856390832
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/Certificado_Diligenciamiento_FURAG_2023_9618973077.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Certificado Diligenciamiento FURAG 2023
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingEightFive"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseEightFive"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseEightFive"
                    >
                      8.5 Ita
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseEightFive"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingEightFive"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <a
                          href="https://apiwebtm.com/uploads/ITA_2019_e9431d8e6b.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          ITA 2019
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/ITA_2020_d29fe87895.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          ITA 2020
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/ITA_2022_b768af10cb.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          ITA 2022
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/ITA_2023_251a0d61fa.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          ITA 2023
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingEightFive"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseEightySix"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseEightySix"
                    >
                      8.6 Software legal
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseEightySix"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingEightySix"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <a
                          href="https://apiwebtm.com/uploads/CERTIFICADO_CUMPLIMIENTO_DERECHOS_DE_AUTOR_VIG_2023_4d46b51834.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Certificado cumplimiento derechos de autor vig 2023
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/Certificado_DNDA_VIG_2021_7e4e7507f5.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Certificado DNDA VIG 2021
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/CERTIFICADO_DNDA_VIG_2022_2456de53b4.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Certificado dnda vig 2022
                        </a>
                        <li className="list-group-item list-group-item-action ">
                          2024
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/INFORME_SOFTWARE_LEGAL_vig_2024_87e5774526.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Informe Software Legal vig 2024
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/Certificado_cumplimiento_Software_legal_vig_2024_9e30ff5ebf.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              Certificado de cumplimiento softwere vig.2024
                            </a>
                          </div>
                        </li>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingEightSeven"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseEightSeven"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseEightSeven"
                    >
                      8.7 RC contaduría general de la nación
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseEightSeven"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingEightSeven"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <a
                          href="https://apiwebtm.com/uploads/RC_CONTADURIA_GENERAL_DE_LA_NACION_2019_f0030fc6bc.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          RC CONTADURIA GENERAL DE LA NACION 2019
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/RC_CONTADURIA_GENERAL_DE_LA_NACION_2020_a2ad516af4.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          RC CONTADURIA GENERAL DE LA NACION 2020
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/RC_CONTADURIA_GENERAL_DE_LA_NACION_2021_f4f7aad0ae.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          RC CONTADURIA GENERAL DE LA NACION 2021
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/RC_CONTADURIA_GENERAL_DE_LA_NACION_2022_5de841f11e.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          RC CONTADURIA GENERAL DE LA NACION 2022
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/RC_CONTADURIA_GENERAL_DE_LA_NACION_2023_7b2fd50488.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          RC CONTADURIA GENERAL DE LA NACION 2023
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/RAD_REND_CUENTA_CGN_2024_ab411fe6c5.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Rad. Rend. de cuentas CGN 2024.
                        </a>
                        <li className="list-group-item list-group-item-action ">
                          2024
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/INFORME_FINANCIERO_enero_marzo_2024_0799d40fca.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              INFORME FINANCIERO enero-marzo-2024
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/INFORME_FINANCIERO_abril_junio_2024_3b06464979.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              INFORME FINANCIERO abril-junio-2024
                            </a>{' '}
                            <a
                              href="https://apiwebtm.com/uploads/INFORME_FINANCIERO_julio_sep_2024_a476c6d6d4.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              INFORME FINANCIERO julio-sep-2024
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/INFORME_FINANCIERO_oct_dic_2024_87945cc701.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              INFORME FINANCIERO oct-dic-2024
                            </a>
                          </div>
                        </li>
                        <li className="list-group-item list-group-item-action ">
                          2025
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/INFORME_FINACIERO_ENE_MZO_2025_3f24bed5e9.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                              INFORME FINACIERO  ENE-MZO-2025
                            </a>
                           
                            
                            <a
                              href="https://apiwebtm.com/uploads/INFORME_FINACIERO_ABR_JUN_2025_bcffad6bb7.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                             INFORME FINACIERO  ABR-JUN-2025
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/INFORME_FINACIERO_JUL_SEP_2025_089d51cf47.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                             INFORME FINACIERO  JUL-SEP-2025
                            </a>
                            <a
                              href="https://apiwebtm.com/uploads/INFORME_FINACIERO_OCT_DIC_2025_b8fbde1aa5.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                             INFORME FINACIERO  OCT-DIC-2025
                            </a>
                          
                          </div>
                        </li>
                         <li className="list-group-item list-group-item-action ">
                          2026
                          <div className="list-group">
                            <a
                              href="https://apiwebtm.com/uploads/INFORME_FINACIERO_ENE_MZO_2026_83105cfcbf.pdf"
                              className="list-group-item list-group-item-action "
                              target="_blank"
                              rel="noreferrer"
                            >
                            INFORME FINACIERO ENE-MZO-2026
                            </a>
                         
                          </div>
                        </li>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingEightEight"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseEightEight"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseEightEight"
                    >
                      8.8 RC CONTRALORIA DISTRITAL DE BARRANQUILLA
                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseEightEight"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingEightEight"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <a
                          href="https://apiwebtm.com/uploads/RC_CONTRALORIA_DISTRITAL_DE_BARRANQUILLA_2019_623d1e6b1d.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          RC CONTRALORIA DISTRITAL DE BARRANQUILLA 2019
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/RC_CONTRALORIA_DISTRITAL_DE_BARRANQUILLA_2020_61ee510849.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          RC CONTRALORIA DISTRITAL DE BARRANQUILLA 2020
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/RC_CONTRALORIA_DISTRITAL_DE_BARRANQUILLA_2021_8c6f968ebe.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          RC CONTRALORIA DISTRITAL DE BARRANQUILLA 2021
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/RC_CONTRALORIA_DISTRITAL_DE_BARRANQUILLA_2022_dbae379785.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          RC CONTRALORIA DISTRITAL DE BARRANQUILLA 2022
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/RC_CONTRALORIA_DISTRITAL_DE_BARRANQUILLA_2023_9ced576de8.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          RC CONTRALORIA DISTRITAL DE BARRANQUILLA 2023
                        </a>
                        <a
                          href="https://apiwebtm.com/uploads/RC_CONTRALORIA_DISTRITAL_DE_BARRANQUILLA_2025_a60402fb12.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          RC CONTRALORIA DISTRITAL DE BARRANQUILLA 2025
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2
                    className="accordion-header"
                    id="panelsStayOpen-headingEightNine"
                  >
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#panelsStayOpen-collapseEightNine"
                      aria-expanded="false"
                      aria-controls="panelsStayOpen-collapseEightNine"
                    >
                      8.9  Política de Tratamiento y Autorización de Datos Personales y de Participación Ciudadana de los Usuarios del Sistema Transmetro S.A.S.

                    </button>
                  </h2>
                  <div
                    id="panelsStayOpen-collapseEightNine"
                    className="accordion-collapse collapse"
                    aria-labelledby="panelsStayOpen-headingEightNine"
                  >
                    <div className="accordion-body">
                      <div className="list-group">
                        <a
                          href="https://apiwebtm.com/uploads/Politica_Tratamiento_Datos_y_Participacion_Ciudadana_Transmetro_c4780e781a.pdf"
                          className="list-group-item list-group-item-action "
                          target="_blank"
                          rel="noreferrer"
                        >
                          Politica Tratamiento Datos y Participacion Ciudadana Transmetro
                        </a>
                       
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 9. Obligación de reportes */}

        <div className="accordion-item">
          <h2 className="accordion-header" id="panelsStayOpen-headingNine">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#panelsStayOpen-collapseNine"
              aria-expanded="false"
              aria-controls="panelsStayOpen-collapseNine"
            >
              9. Obligación de reporte de información
            </button>
          </h2>
          <div
            id="panelsStayOpen-collapseNine"
            className="accordion-collapse collapse"
            aria-labelledby="panelsStayOpen-headingNine"
          >
            <div className="accordion-body">
              <div className="list-group">
                <li className="list-group-item list-group-item-action ">
                  2020
                  <div className="list-group">
                    <a
                      href="https://apiwebtm.com/uploads/RAD_REND_CTA_CDB_201902_ae6ae401e4.pdf"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      RAD. REND CTA. CDB 201902
                    </a>
                    <a
                      href="https://apiwebtm.com/uploads/RAD_REND_CTA_CGN_2019_8430c5ee70.pdf"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      RAD. REND CTA. CGN 2019
                    </a>{' '}
                  </div>
                </li>

                <li className="list-group-item list-group-item-action ">
                  2021
                  <div className="list-group">
                    <a
                      href="https://apiwebtm.com/uploads/RAD_REND_CTA_CDB_2020_08205a77fd.pdf"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      RAD. REND CTA CDB 2020
                    </a>
                    <a
                      href="https://apiwebtm.com/uploads/RAD_REND_CTA_CGN_2020_1875bb272c.pdf"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      RAD. REND CTA CGN 2020
                    </a>{' '}
                  </div>
                </li>
                <li className="list-group-item list-group-item-action ">
                  2022
                  <div className="list-group">
                    <a
                      href="https://apiwebtm.com/uploads/RAD_REND_CTA_CDB_2021_658fab8dc3.pdf"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      RAD. REND CTA CDB 2021
                    </a>
                    <a
                      href="https://apiwebtm.com/uploads/RAD_REND_CTA_CGN_2021_f8b32fb951.pdf"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      RAD. REND CTA CGN 2021
                    </a>{' '}
                  </div>
                </li>
                <li className="list-group-item list-group-item-action ">
                  2023
                  <div className="list-group">
                    <a
                      href="https://apiwebtm.com/uploads/RAD_REND_CTA_CGN_2022_ebe2c1754a.pdf"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      RAD REND CTA CGN 2022
                    </a>
                    <a
                      href="https://apiwebtm.com/uploads/RAD_REND_CTA_CDB_2022_cf978d170a.pdf"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      RAD. REND CTA CDB 2022
                    </a>{' '}
                  </div>
                </li>
                <li className="list-group-item list-group-item-action ">
                  2024
                  <div className="list-group">
                    <a
                      href="https://apiwebtm.com/uploads/RAD_REND_CUENTA_CDB_2023_6ea8596de5.pdf"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      RAD. REND CUENTA CDB 2023
                    </a>
                    <a
                      href="https://apiwebtm.com/uploads/RAD_REND_CUENTA_CGN_2023_b4075f9887.pdf"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      RAD. REND CUENTA CGN 2023
                    </a>{' '}
                    <a
                      href="https://apiwebtm.com/uploads/ADMISION_DE_ACCION_POPULAR_TRANSMETRO_51d1d1356c.pdf"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      ADMISIÓN DE ACCIÓN POPULAR - TRANSMETRO
                    </a>
                  </div>
                </li>
                <li className="list-group-item list-group-item-action ">
                  2025
                  <div className="list-group">
                    <a
                      href="https://apiwebtm.com/uploads/RADICADO_REND_CUENTA_CDB_2024_ad0d2a6c90.pdf"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      RADICADO REND. CUENTA CDB 2024
                    </a>

                    <a
                      href="https://apiwebtm.com/uploads/RAD_REND_CUENTA_CGN_2024_0e487bec04.pdf"
                      className="list-group-item list-group-item-action "
                      target="_blank"
                      rel="noreferrer"
                    >
                      RAD. REND. CUENTA CGN 2024
                    </a>
                    
                  </div>
                </li>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Acordeon;
