
```mermaid
graph TD;
    A[Início: Esgoto Bruto] --> B(1. Caixa de Gordura);
    B --> C(2. Gradeamento);
    C --> D(3. Calha Parshall de Entrada);
    D --> E(4. Tanque de Equalização);
    E --> F(5. Reator Anaeróbio com Bambus);
    F --> G(6. Filtros);
    G --> H(7. Caixa de Desinfecção);
    H --> I(8. Calha Parshall de Saída);
    I --> J[Fim: Efluente Tratado para o Rio];

    subgraph "Tratamento Preliminar"
        B;
        C;
    end

    subgraph "Controle e Equalização"
        D;
        E;
    end

    subgraph "Tratamento Biológico e Polimento"
        F;
        G;
    end

    subgraph "Finalização"
        H;
        I;
    end

     ```